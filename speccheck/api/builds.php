<?php
// Saved builds for the current visitor.
//   GET    /api/builds.php           list
//   POST   /api/builds.php           {name, cpu, gpu, ram, resolution}
//   DELETE /api/builds.php?id=123
require __DIR__ . '/bootstrap.php';
const MAX_SAVED = 20;

$cid = client_id();
$pdo = db();

switch (method()) {
    case 'GET':
        $st = $pdo->prepare('SELECT id, name, cpu, gpu, ram_gb AS ram, resolution, created_at FROM saved_builds WHERE client_id = ? ORDER BY created_at DESC, id DESC');
        $st->execute([$cid]);
        ok($st->fetchAll());

    case 'POST':
        $in = body();
        $b = validate_build($in);
        $name = trim((string)($in['name'] ?? ''));
        if ($name === '' || mb_strlen($name) > 60) fail(422, 'Name must be 1–60 characters');
        $count = $pdo->prepare('SELECT COUNT(*) FROM saved_builds WHERE client_id = ?');
        $count->execute([$cid]);
        if ((int)$count->fetchColumn() >= MAX_SAVED) fail(409, 'Saved build limit reached (' . MAX_SAVED . ')');
        $pdo->prepare('INSERT INTO saved_builds (client_id, name, cpu, gpu, ram_gb, resolution) VALUES (?,?,?,?,?,?)')
            ->execute([$cid, $name, $b['cpu'], $b['gpu'], $b['ram'], $b['resolution']]);
        ok(['id' => (int)$pdo->lastInsertId()], 201);

    case 'DELETE':
        $id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT);
        if ($id === false) fail(422, 'id is required');
        $st = $pdo->prepare('DELETE FROM saved_builds WHERE id = ? AND client_id = ?');
        $st->execute([$id, $cid]);
        if (!$st->rowCount()) fail(404, 'Build not found');
        ok(['deleted' => $id]);

    default:
        fail(405, 'Method not allowed');
}
