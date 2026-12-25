<?php
// Hands the voice orb a Deepgram credential. No key in this file: it is read from
// deepgram-config.php, which is placed by hand once and never committed. A deploy replaces
// public_html, so keep that file above it: domains/<domain>/deepgram-config.php.

declare(strict_types=1);

header('Content-Type: application/json');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['message' => 'POST only']));
}

function fail(string $message): never
{
    http_response_code(500);
    exit(json_encode(['message' => $message]));
}

// Above the web root first (up to the account home), then next to this file.
$configPath = null;
foreach ([dirname(__DIR__, 2), dirname(__DIR__, 3), dirname(__DIR__, 4), __DIR__] as $dir) {
    if (is_file($dir . '/deepgram-config.php')) {
        $configPath = $dir . '/deepgram-config.php';
        break;
    }
}
if ($configPath === null) {
    fail('Deepgram config missing: put deepgram-config.php in the folder above public_html');
}
try {
    $config = require $configPath;
} catch (Throwable $e) {
    fail('Deepgram config could not be loaded: check deepgram-config.php for a PHP syntax error');
}
$key = trim((string) ($config['deepgram_api_key'] ?? ''));

if ($key === '') {
    fail('Deepgram config has no deepgram_api_key value');
}
if (!function_exists('curl_init')) {
    fail('PHP cURL extension is not enabled');
}

// Prefer a short-lived grant token.
$ch = curl_init('https://api.deepgram.com/v1/auth/grant');
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 20,
    CURLOPT_HTTPHEADER => ['Authorization: Token ' . $key, 'Content-Type: application/json'],
    CURLOPT_POSTFIELDS => '{}',
]);
$response = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);

if ($response !== false && $status < 400 && is_array($grant = json_decode($response, true)) && !empty($grant['access_token'])) {
    exit(json_encode($grant));
}

// The API key itself never goes to the browser. Granting tokens needs a key with the "Member" role.
error_log('Deepgram token grant failed with HTTP ' . $status);
fail('Voice assistant is unavailable');
