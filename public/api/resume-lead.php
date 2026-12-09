<?php
// Free ATS resume score, step 1: record the lead and hand back a signed token for resume-score.php.
// Dev: `npm run dev:api` starts `php -S 127.0.0.1:8787` and vite proxies /api/resume-* to it.
// The config (anthropic-config.php) is found in the clone root locally, above public_html in production.
// Writes one CSV row per lead outside public_html. Never sends email.

declare(strict_types=1);
define('RESUME_API', true);
require __DIR__ . '/_resume_common.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    fail(405, 'POST only.', 'method');
}
$cfg = load_config();
$body = json_decode((string) file_get_contents('php://input', false, null, 0, 4096), true);
if (!is_array($body)) {
    fail(400, 'Please fill in the form again.', 'bad_request');
}
// Honeypot: a real visitor never sees this field. Pretend success so bots learn nothing.
if (trim((string) ($body['website'] ?? '')) !== '') {
    respond(200, ['ok' => true, 'lead_token' => b64u(random_bytes(18)) . '.' . bin2hex(random_bytes(32))]); // unusable token
}

$name = trim(preg_replace('/\s+/u', ' ', (string) ($body['name'] ?? '')));
$email = trim((string) ($body['email'] ?? ''));
$phone = trim((string) ($body['phone'] ?? ''));
$len = mb_strlen($name);
if ($len < 2 || $len > 80 || preg_match('/[\x00-\x1f<>]/u', $name)) {
    fail(422, 'Please enter your full name (2 to 80 characters).', 'invalid_name');
}
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fail(422, 'Please enter a valid email address.', 'invalid_email');
}
$digits = preg_replace('/\D/', '', $phone);
if (!preg_match('/^\+?[\d\s().-]+$/', $phone) || strlen($digits) < 7 || strlen($digits) > 15) {
    fail(422, 'Please enter a valid phone number (7 to 15 digits).', 'invalid_phone');
}
if (($body['consent'] ?? null) !== true) {
    fail(422, 'Please tick the consent box to continue.', 'consent_required');
}

state_gc();
$limit = (int) ($cfg['lead_hourly_limit'] ?? 20);
if (rl_window('lead-' . client_ip_hash(), 3600, true) >= $limit) {
    fail(429, 'Too many requests. Please try again later.', 'rate_limited');
}

// CSV/formula injection: a leading = + - @ (or tab/CR) gets a quote in front.
$safe = fn(string $v): string => preg_match('/^[=+\-@\t\r]/', $v) ? "'" . $v : $v;
$dir = data_dir('leads');
$file = $dir . '/resume-leads.csv';
$isNew = !is_file($file);
$f = fopen($file, 'a');
if (!$f) {
    error_log('resume-lead: cannot open lead file');
    fail(500, 'Something went wrong. Please try again.', 'server_error');
}
flock($f, LOCK_EX);
if ($isNew) {
    @chmod($file, 0600);
    fputcsv($f, ['timestamp', 'name', 'email', 'phone', 'ip_hash', 'consent_version'], ',', '"', '');
}
fputcsv($f, [gmdate('c'), $safe($name), $safe($email), $safe($phone), client_ip_hash(), CONSENT_VERSION], ',', '"', '');
flock($f, LOCK_UN);
fclose($f);

respond(200, ['ok' => true, 'lead_token' => token_make()]);
