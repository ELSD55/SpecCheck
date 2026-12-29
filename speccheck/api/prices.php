<?php
// Component prices with trends computed from recorded price history.
//   GET  /api/prices.php?name=NVIDIA%20RTX%204070
//   POST /api/prices.php  (header X-Admin-Key)  {name, price}   records today's price
require __DIR__ . '/bootstrap.php';

$pdo = db();

if (method() === 'GET') {
    $name = trim((string)($_GET['name'] ?? ''));
    if ($name === '') fail(422, 'name is required');
    $st = $pdo->prepare('SELECT p.price_usd AS price, p.recorded_on AS date FROM prices p JOIN hardware h ON h.id = p.hardware_id WHERE h.name = ? ORDER BY p.recorded_on DESC LIMIT 60');
    $st->execute([$name]);
    $rows = $st->fetchAll();
    if (!$rows) fail(404, 'No price data for that component');

    $latest = $rows[0];
    // Compare with the closest observation at least ~30 days older. If none exists, report no trend
    // rather than inventing one.
    $trend = null;
    $cutoff = strtotime($latest['date'] . ' -30 days');
    foreach ($rows as $r) {
        if (strtotime($r['date']) <= $cutoff) {
            $trend = round(($latest['price'] - $r['price']) / $r['price'] * 100, 1);
            break;
        }
    }
    ok(['name' => $name, 'price' => (float)$latest['price'], 'asOf' => $latest['date'], 'trendPct' => $trend]);
}

if (method() === 'POST') {
    $key = config()['admin_key'];
    $sent = $_SERVER['HTTP_X_ADMIN_KEY'] ?? '';
    if ($key === '' || !hash_equals($key, $sent)) fail(403, 'Forbidden');
    $in = body();
    $price = filter_var($in['price'] ?? null, FILTER_VALIDATE_FLOAT);
    if ($price === false || $price <= 0 || $price > 100000) fail(422, 'Invalid price');
    $st = $pdo->prepare('SELECT id FROM hardware WHERE name = ?');
    $st->execute([trim((string)($in['name'] ?? ''))]);
    $hid = $st->fetchColumn();
    if (!$hid) fail(404, 'Unknown hardware');
    $pdo->prepare('INSERT INTO prices (hardware_id, price_usd, recorded_on) VALUES (?, ?, CURDATE()) ON DUPLICATE KEY UPDATE price_usd = VALUES(price_usd)')
        ->execute([$hid, $price]);
    ok(['recorded' => true], 201);
}

fail(405, 'Method not allowed');
