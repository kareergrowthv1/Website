<?php
// Shared helpers for resume-lead.php and resume-score.php (free ATS resume score).
// Not an endpoint: it refuses to run unless an endpoint defined RESUME_API first.
//
// Secrets and state live OUTSIDE public_html, like deepgram-config.php:
//   anthropic-config.php  (found in the same folders authenticate.php searches; locally the clone root)
//   <config folder>/leads/resume-leads.csv      lead log (0600)
//   <config folder>/resume-state/               rate-limit and token counters
// Config keys: anthropic_api_key, model, daily_cap, token_secret, and optional ip_hourly_limit,
// lead_hourly_limit, anthropic_base_url, anthropic_version, effort, data_dir.

declare(strict_types=1);

if (!defined('RESUME_API')) {
    http_response_code(404);
    exit;
}

const CONSENT_VERSION = 'resume-score-v1';
const TOKEN_TTL = 7200;
const TOKEN_MAX_SCORES = 3;

ini_set('display_errors', '0'); // never leak warnings/paths into the JSON
header('Content-Type: application/json');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never
{
    http_response_code($status);
    exit(json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
}

function fail(int $status, string $message, string $code = 'error'): never
{
    respond($status, ['ok' => false, 'message' => $message, 'code' => $code]);
}

function load_config(): array
{
    static $config = null;
    if ($config !== null) {
        return $config;
    }
    $path = null;
    $override = getenv('ANTHROPIC_CONFIG_PATH'); // set by tests / php -S only
    if ($override !== false && is_file($override)) {
        $path = $override;
    } else {
        foreach ([dirname(__DIR__, 2), dirname(__DIR__, 3), dirname(__DIR__, 4), __DIR__] as $dir) {
            if (is_file($dir . '/anthropic-config.php')) {
                $path = $dir . '/anthropic-config.php';
                break;
            }
        }
    }
    if ($path === null) {
        error_log('resume-api: anthropic-config.php not found');
        fail(500, 'This feature is not available right now.', 'server_error');
    }
    try {
        $loaded = require $path;
    } catch (Throwable $e) {
        error_log('resume-api: config load failed: ' . $e->getMessage());
        fail(500, 'This feature is not available right now.', 'server_error');
    }
    if (!is_array($loaded)) {
        error_log('resume-api: config did not return an array');
        fail(500, 'This feature is not available right now.', 'server_error');
    }
    $loaded['_dir'] = dirname($path);
    if (realpath($loaded['_dir']) === realpath(__DIR__) && empty($loaded['data_dir'])) {
        error_log('resume-api: config sits in the web folder; move it above public_html');
        fail(500, 'This feature is not available right now.', 'server_error');
    }
    return $config = $loaded;
}

function token_secret(): string
{
    $c = load_config();
    $s = trim((string) ($c['token_secret'] ?? ''));
    if ($s === '') {
        $key = trim((string) ($c['anthropic_api_key'] ?? ''));
        if ($key === '') {
            error_log('resume-api: no token_secret and no api key to derive one from');
            fail(500, 'This feature is not available right now.', 'server_error');
        }
        $s = hash('sha256', 'resume-token|' . $key);
    }
    return $s;
}

function data_dir(string $sub): string
{
    $c = load_config();
    $base = !empty($c['data_dir']) ? rtrim((string) $c['data_dir'], '/') : $c['_dir'];
    $dir = $base . '/' . $sub;
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) {
        error_log('resume-api: cannot create ' . $dir);
        fail(500, 'This feature is not available right now.', 'server_error');
    }
    return $dir;
}

function client_ip_hash(): string
{
    return substr(hash_hmac('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? ''), token_secret()), 0, 16);
}

// ---- rate limiting (file counters, flock) ----

function state_file(string $name): string
{
    return data_dir('resume-state') . '/' . preg_replace('/[^a-z0-9._-]/i', '_', $name);
}

/** Timestamps within the window for a bucket; optionally records a new hit. Returns count BEFORE recording. */
function rl_window(string $name, int $window, bool $record): int
{
    $f = fopen(state_file($name), 'c+');
    if (!$f) {
        return 0;
    }
    flock($f, LOCK_EX);
    $now = time();
    $hits = array_values(array_filter(
        array_map('intval', array_filter(explode("\n", (string) stream_get_contents($f)), 'strlen')),
        fn($t) => $t > $now - $window
    ));
    $count = count($hits);
    if ($record) {
        $hits[] = $now;
    }
    ftruncate($f, 0);
    rewind($f);
    fwrite($f, implode("\n", $hits));
    flock($f, LOCK_UN);
    fclose($f);
    return $count;
}

/** Plain counter file (token uses, daily total). $delta may be negative. Returns the new value. */
function counter_add(string $name, int $delta): int
{
    $f = fopen(state_file($name), 'c+');
    if (!$f) {
        return 0;
    }
    flock($f, LOCK_EX);
    $v = max(0, (int) trim((string) stream_get_contents($f)) + $delta);
    ftruncate($f, 0);
    rewind($f);
    fwrite($f, (string) $v);
    flock($f, LOCK_UN);
    fclose($f);
    return $v;
}

function counter_get(string $name): int
{
    $p = state_file($name);
    return is_file($p) ? (int) trim((string) @file_get_contents($p)) : 0;
}

/** Occasionally delete state files older than 3 days. */
function state_gc(): void
{
    if (random_int(1, 50) !== 1) {
        return;
    }
    $dir = data_dir('resume-state');
    foreach (glob($dir . '/*') ?: [] as $p) {
        if (is_file($p) && filemtime($p) < time() - 3 * 86400) {
            @unlink($p);
        }
    }
}

// ---- lead token: base64url(json{id,exp}) . '.' . hmac ----

function b64u(string $s): string
{
    return rtrim(strtr(base64_encode($s), '+/', '-_'), '=');
}

function b64u_dec(string $s): string|false
{
    return base64_decode(strtr($s, '-_', '+/'), true);
}

function token_make(): string
{
    $p = b64u(json_encode(['id' => bin2hex(random_bytes(8)), 'exp' => time() + TOKEN_TTL]));
    return $p . '.' . hash_hmac('sha256', $p, token_secret());
}

/** Returns token id, or null if tampered, malformed or expired. */
function token_verify(string $token): ?string
{
    $parts = explode('.', $token);
    if (count($parts) !== 2 || !hash_equals(hash_hmac('sha256', $parts[0], token_secret()), $parts[1])) {
        return null;
    }
    $raw = b64u_dec($parts[0]);
    $d = $raw === false ? null : json_decode($raw, true);
    if (!is_array($d) || !isset($d['id'], $d['exp']) || !is_string($d['id']) || (int) $d['exp'] < time()
        || !preg_match('/^[a-f0-9]{16}$/', $d['id'])) {
        return null;
    }
    return $d['id'];
}
