<?php
// Short share links.
//   POST /api/share.php        {cpu, gpu, ram, resolution}  -> {code}
//   GET  /api/share.php?code=  -> build
require __DIR__ . '/bootstrap.php';

$pdo = db();

if (method() === 'POST') {
    $b = validate_build(body());
    // Re-use an existing code for an identical build to avoid bloating the table.
    $st = $pdo->prepare('SELECT code FROM shared_builds WHERE cpu = ? AND gpu = ? AND ram_gb = ? AND resolution = ?');
    $st->execute([$b['cpu'], $b['gpu'], $b['ram'], $b['resolution']]);
    if ($code = $st->fetchColumn()) ok(['code' => $code]);

    $alphabet = 'abcdefghjkmnpqrstuvwxyz23456789'; // no look-alike characters
    for ($try = 0; $try < 5; $try++) {
        $code = '';
        for ($i = 0; $i < 8; $i++) $code .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        try {
            $pdo->prepare('INSERT INTO shared_builds (code, cpu, gpu, ram_gb, resolution) VALUES (?,?,?,?,?)')
                ->execute([$code, $b['cpu'], $b['gpu'], $b['ram'], $b['resolution']]);
            ok(['code' => $code], 201);
        } catch (PDOException $e) {
            if ($e->getCode() !== '23000') throw $e; // duplicate code → retry
        }
    }
    fail(500, 'Could not create share code');
}

if (method() === 'GET') {
    $code = (string)($_GET['code'] ?? '');
    if (!preg_match('/^[a-z0-9]{8}$/', $code)) fail(422, 'Invalid code');
    $st = $pdo->prepare('SELECT cpu, gpu, ram_gb AS ram, resolution FROM shared_builds WHERE code = ?');
    $st->execute([$code]);
    $row = $st->fetch();
    $row ? ok($row) : fail(404, 'Share link not found');
}

fail(405, 'Method not allowed');
