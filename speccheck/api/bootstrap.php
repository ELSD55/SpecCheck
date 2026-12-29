<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

set_exception_handler(function (Throwable $e) {
    error_log('[speccheck] ' . $e->getMessage());
    fail(500, 'Server error');
});

function fail(int $status, string $message): never {
    http_response_code($status);
    echo json_encode(['error' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

function ok(mixed $data = null, int $status = 200): never {
    http_response_code($status);
    echo json_encode(['ok' => true, 'data' => $data], JSON_UNESCAPED_UNICODE);
    exit;
}

function config(): array {
    static $cfg = null;
    return $cfg ??= require __DIR__ . '/config.php';
}

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $c = config();
    $pdo = new PDO(
        "mysql:host={$c['db_host']};dbname={$c['db_name']};charset=utf8mb4",
        $c['db_user'], $c['db_pass'],
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::MYSQL_ATTR_INIT_COMMAND => "SET time_zone = '+00:00'", // timestamps are UTC; the browser localises them
        ]
    );
    return $pdo;
}

function method(): string {
    return $_SERVER['REQUEST_METHOD'] ?? 'GET';
}

function body(): array {
    $raw = file_get_contents('php://input');
    if ($raw === '' || $raw === false) return [];
    if (strlen($raw) > 10_000) fail(413, 'Request too large');
    $data = json_decode($raw, true);
    if (!is_array($data)) fail(400, 'Invalid JSON');
    return $data;
}

/**
 * Identify the anonymous visitor from the X-Client-Token header.
 * The raw token never touches the database — only its SHA-256 hash.
 */
function client_id(): int {
    $token = $_SERVER['HTTP_X_CLIENT_TOKEN'] ?? '';
    if (!preg_match('/^[a-f0-9]{32,64}$/', $token)) fail(401, 'Missing or invalid client token');
    $hash = hash('sha256', $token);
    $st = db()->prepare('SELECT id FROM clients WHERE token_hash = ?');
    $st->execute([$hash]);
    $id = $st->fetchColumn();
    if ($id) return (int)$id;
    db()->prepare('INSERT INTO clients (token_hash) VALUES (?)')->execute([$hash]);
    return (int)db()->lastInsertId();
}

const RESOLUTIONS = ['720p', '1080p', '1440p', '4K'];

/** Validate a CPU/GPU/RAM/resolution payload against the hardware table. */
function validate_build(array $in): array {
    $cpu = trim((string)($in['cpu'] ?? ''));
    $gpu = trim((string)($in['gpu'] ?? ''));
    $ram = filter_var($in['ram'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 256]]);
    $res = (string)($in['resolution'] ?? '1080p');
    if ($cpu === '' || $gpu === '' || $ram === false) fail(422, 'cpu, gpu and ram are required');
    if (!in_array($res, RESOLUTIONS, true)) fail(422, 'Invalid resolution');
    $st = db()->prepare('SELECT COUNT(*) FROM hardware WHERE type = ? AND name = ?');
    $st->execute(['cpu', $cpu]);
    if (!$st->fetchColumn()) fail(422, 'Unknown CPU');
    $st->execute(['gpu', $gpu]);
    if (!$st->fetchColumn()) fail(422, 'Unknown GPU');
    return ['cpu' => $cpu, 'gpu' => $gpu, 'ram' => $ram, 'resolution' => $res];
}
