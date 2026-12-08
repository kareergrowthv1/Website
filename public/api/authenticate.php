<?php
// Hands the voice orb a Deepgram credential. No key in this file: it is read from
// deepgram-config.php next to it, which is uploaded by hand and never committed.

declare(strict_types=1);

header('Content-Type: application/json');
header('Cache-Control: no-store');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['message' => 'POST only']));
}

$configPath = __DIR__ . '/deepgram-config.php';
$config = is_file($configPath) ? require $configPath : [];
$key = trim((string) ($config['deepgram_api_key'] ?? ''));

if ($key === '') {
    http_response_code(500);
    exit(json_encode(['message' => 'Deepgram API key not configured']));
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

if ($response !== false && $status < 400 && is_array($grant = json_decode($response, true))) {
    exit(json_encode($grant));
}

// Fallback, as on validprofile: keys without grant permission are sent to the browser as they are.
// That makes the key visible to visitors. With a "Member" role key, delete this line.
echo json_encode(['key' => $key]);
