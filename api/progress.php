<?php
/* =========================================================================
   LA MAZMORRA DEL CÓDIGO · API de progreso (OPCIONAL — capa RPG del final).
   No bloquea el juego: si la BD no está importada, el front sigue con
   localStorage. Endpoints:
     GET  api/progress.php?player=NombreJugador     -> carga estado
     POST api/progress.php  (JSON)                  -> guarda estado
   ========================================================================= */

require __DIR__ . '/db.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }

try {
    $pdo = db();

    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $username = trim($_GET['player'] ?? '');
        if ($username === '') json_out(['ok' => false, 'error' => 'falta player'], 400);

        $stmt = $pdo->prepare('SELECT id, username, xp, coins, rank_index, correct FROM players WHERE username = ?');
        $stmt->execute([$username]);
        $player = $stmt->fetch();

        if (!$player) json_out(['ok' => true, 'found' => false]);

        $p = $pdo->prepare('SELECT lang, level, last_idx, completed FROM progress WHERE player_id = ?');
        $p->execute([$player['id']]);
        json_out(['ok' => true, 'found' => true, 'player' => $player, 'progress' => $p->fetchAll()]);
    }

    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $body = json_decode(file_get_contents('php://input'), true) ?: [];
        $username = trim($body['player'] ?? '');
        if ($username === '') json_out(['ok' => false, 'error' => 'falta player'], 400);

        // Upsert del jugador.
        $pdo->prepare(
            'INSERT INTO players (username, xp, coins, rank_index, correct)
             VALUES (:u, :xp, :co, :ri, :cr)
             ON DUPLICATE KEY UPDATE xp=:xp, coins=:co, rank_index=:ri, correct=:cr'
        )->execute([
            ':u'  => $username,
            ':xp' => (int)($body['xp'] ?? 0),
            ':co' => (int)($body['coins'] ?? 0),
            ':ri' => (int)($body['rank_index'] ?? 0),
            ':cr' => (int)($body['correct'] ?? 0),
        ]);

        $id = $pdo->query('SELECT id FROM players WHERE username = ' . $pdo->quote($username))->fetchColumn();

        // Upsert del progreso (lenguaje/nivel/índice actual).
        if (isset($body['lang'], $body['level'])) {
            $pdo->prepare(
                'INSERT INTO progress (player_id, lang, level, last_idx, completed)
                 VALUES (:pid, :lang, :lvl, :idx, :done)
                 ON DUPLICATE KEY UPDATE last_idx=:idx, completed=:done'
            )->execute([
                ':pid'  => $id,
                ':lang' => $body['lang'],
                ':lvl'  => (int)$body['level'],
                ':idx'  => (int)($body['idx'] ?? 0),
                ':done' => (int)($body['completed'] ?? 0),
            ]);
        }
        json_out(['ok' => true, 'player_id' => (int)$id]);
    }

    json_out(['ok' => false, 'error' => 'método no soportado'], 405);

} catch (Throwable $e) {
    // Falla silenciosa: el front usará localStorage.
    json_out(['ok' => false, 'error' => 'BD no disponible', 'detail' => $e->getMessage()], 200);
}
