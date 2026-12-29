<?php
// FPS check history for the current visitor (latest 10).
//   GET    /api/history.php
//   POST   /api/history.php   {cpu, gpu, ram, resolution, avgFps}
//   DELETE /api/history.php   clears all
require __DIR__ . '/bootstrap.php';
const MAX_HISTORY = 10;

$cid = client_id();
$pdo = db();

switch (method()) {
    case 'GET':
        $st = $pdo->prepare('SELECT id, cpu, gpu, ram_gb AS ram, resolution, avg_fps AS avgFps, created_at FROM history WHERE client_id = ? ORDER BY created_at DESC, id DESC LIMIT ' . MAX_HISTORY);
        $st->execute([$cid]);
        ok($st->fetchAll());

    case 'POST':
        $in = body();
        $b = validate_build($in);
        $fps = filter_var($in['avgFps'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1, 'max_range' => 999]]);
        if ($fps === false) fail(422, 'avgFps must be 1–999');
        $pdo->prepare('INSERT INTO history (client_id, cpu, gpu, ram_gb, resolution, avg_fps) VALUES (?,?,?,?,?,?)')
            ->execute([$cid, $b['cpu'], $b['gpu'], $b['ram'], $b['resolution'], $fps]);
        // keep only the newest MAX_HISTORY rows
        $pdo->prepare('DELETE FROM history WHERE client_id = ? AND id NOT IN (SELECT id FROM (SELECT id FROM history WHERE client_id = ? ORDER BY created_at DESC, id DESC LIMIT ' . MAX_HISTORY . ') keep)')
            ->execute([$cid, $cid]);
        ok(['saved' => true], 201);

    case 'DELETE':
        $pdo->prepare('DELETE FROM history WHERE client_id = ?')->execute([$cid]);
        ok(['cleared' => true]);

    default:
        fail(405, 'Method not allowed');
}
