<?php
// GET /api/catalog.php — every reference table the frontend needs, in one request.
require __DIR__ . '/bootstrap.php';
if (method() !== 'GET') fail(405, 'Method not allowed');

$pdo = db();
$hw = $pdo->query('SELECT h.type, h.name, h.score, h.tdp, h.cores, h.gaming_score, h.prod_score, h.multi_score,
    (SELECT p.price_usd FROM prices p WHERE p.hardware_id = h.id ORDER BY p.recorded_on DESC LIMIT 1) AS price
    FROM hardware h ORDER BY h.type, h.name')->fetchAll();

$cpus = []; $gpus = [];
foreach ($hw as $r) {
    $row = ['name' => $r['name'], 'score' => (float)$r['score'], 'tdp' => $r['tdp'], 'cores' => $r['cores'],
            'gaming' => $r['gaming_score'], 'prod' => $r['prod_score'], 'multi' => $r['multi_score'],
            'price' => $r['price'] === null ? null : (float)$r['price']];
    if ($r['type'] === 'cpu') $cpus[] = $row; else $gpus[] = $row;
}

$presets = [];
foreach ($pdo->query('SELECT use_case, resolution, cpu_name, gpu_name, ram_gb, price_usd FROM build_presets')->fetchAll() as $p) {
    $presets[$p['use_case']][$p['resolution']][] = [
        'cpu' => $p['cpu_name'], 'gpu' => $p['gpu_name'], 'ram' => (int)$p['ram_gb'], 'price' => (float)$p['price_usd'],
    ];
}

header('Cache-Control: public, max-age=3600');
ok([
    'cpus'     => $cpus,
    'gpus'     => $gpus,
    'phones'   => array_map(fn($r) => ['name' => $r['name'], 'score' => (float)$r['score']],
                      $pdo->query('SELECT name, score FROM phone_chips ORDER BY name')->fetchAll()),
    'games'    => array_map(fn($r) => ['name' => $r['name'], 'demand' => $r['demand'], 'visible' => (bool)$r['featured']],
                      $pdo->query('SELECT name, demand, featured FROM games ORDER BY sort_order')->fetchAll()),
    'mobile'   => $pdo->query('SELECT name, demand FROM mobile_games ORDER BY sort_order')->fetchAll(),
    'apps'     => array_map(fn($r) => ['name' => $r['name'], 'category' => $r['category'], 'cpuW' => (float)$r['cpuW'],
                                       'gpuW' => (float)$r['gpuW'], 'ramMin' => (int)$r['ramMin']],
                      $pdo->query('SELECT name, category, cpu_weight AS cpuW, gpu_weight AS gpuW, ram_min AS ramMin FROM productivity_apps ORDER BY id')->fetchAll()),
    'presets'  => $presets,
]);
