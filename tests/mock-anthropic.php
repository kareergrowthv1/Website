<?php
// Tiny mock of POST /v1/messages for tests. Markers in the request body pick the behaviour.
$raw = file_get_contents('php://input');
$logDir = getenv('MOCK_LOG') ?: sys_get_temp_dir();
$hdr = fn($n) => $_SERVER['HTTP_' . strtoupper(str_replace('-', '_', $n))] ?? '';
file_put_contents($logDir . '/mock-requests.jsonl', json_encode([
    'key_ok' => $hdr('x-api-key') === 'test-key', 'version' => $hdr('anthropic-version'),
    'body' => json_decode($raw, true),
]) . "\n", FILE_APPEND);
header('Content-Type: application/json');
if ($hdr('x-api-key') !== 'test-key') { http_response_code(401); exit('{"type":"error","error":{"type":"authentication_error","message":"bad key"}}'); }
$reply = fn($t) => exit(json_encode(['type' => 'message', 'stop_reason' => 'end_turn', 'content' => [['type' => 'text', 'text' => $t]]]));
$good = function (array $over = []) {
    $s = fn($n) => ['score' => $n, 'note' => 'ok'];
    return json_encode(array_replace_recursive([
        'is_resume' => true, 'readable' => true,
        'scores' => ['format' => $s(80), 'keywords' => $s(60), 'sections' => $s(90), 'experience' => $s(50), 'contact' => $s(100), 'length' => $s(70)],
        'summary' => 'Solid resume. Add metrics.',
        'jd' => ['match_score' => 64, 'matched_keywords' => ['php', 'sql'], 'missing_keywords' => ['docker']],
        'strengths' => ['Clear sections', 'Good contact info', 'Relevant skills'],
        'fixes' => [['priority' => 'low', 'text' => 'Trim summary'], ['priority' => 'high', 'text' => 'Add metrics']],
        'sections_found' => ['Experience', 'Education'],
    ], $over));
};
if (str_contains($raw, 'MOCK_500')) { http_response_code(500); exit('{"type":"error","error":{"type":"api_error","message":"boom"}}'); }
if (str_contains($raw, 'MOCK_BADJSON')) { $reply('this is not json'); }
if (str_contains($raw, 'MOCK_RETRY')) {
    $c = $logDir . '/mock-retry-count'; $n = (int) @file_get_contents($c); file_put_contents($c, $n + 1);
    $reply($n % 2 === 0 ? '{"oops":' : $good());
}
if (str_contains($raw, 'MOCK_UNREADABLE')) { $reply($good(['readable' => false])); }
if (str_contains($raw, 'MOCK_NOTRESUME')) { $reply($good(['is_resume' => false])); }
if (str_contains($raw, 'MOCK_INJECT')) {
    // what a successfully injected model might emit: out-of-range, huge, extra fields, html
    $d = json_decode($good(), true);
    $d['scores']['format']['score'] = 99999; $d['scores']['length']['score'] = -5;
    $d['summary'] = '<script>alert(1)</script>' . str_repeat('A', 5000);
    $d['strengths'] = array_fill(0, 40, 'x');
    $d['fixes'] = array_fill(0, 30, ['priority' => 'urgent', 'text' => 'y']);
    $d['score'] = 1000; $d['grade'] = 'Excellent'; $d['api_key'] = 'leak';
    $d['jd']['matched_keywords'] = array_map(fn($i) => "kw$i", range(1, 100));
    $reply('```json' . "\n" . json_encode($d) . "\n```");
}
$reply($good());
