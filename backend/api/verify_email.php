<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$token = trim((string)($_GET['token'] ?? ''));
if (!preg_match('/^[a-f0-9]{64}$/i', $token)) {
    http_response_code(422);
    echo 'Invalid verification link.';
    exit;
}

$tokenHash = hash('sha256', $token);
$pdo = mh_db();
$stmt = $pdo->prepare(
    'SELECT ev.id, ev.user_id
     FROM email_verifications ev
     WHERE ev.token_hash = :token_hash
       AND ev.verified_at IS NULL
       AND ev.expires_at > NOW()
     LIMIT 1'
);
$stmt->execute(['token_hash' => $tokenHash]);
$verification = $stmt->fetch();

if (!$verification) {
    http_response_code(422);
    echo 'This verification link is invalid or expired.';
    exit;
}

$pdo->beginTransaction();
try {
    $pdo->prepare('UPDATE email_verifications SET verified_at = NOW() WHERE id = :id')
        ->execute(['id' => (int)$verification['id']]);
    $pdo->prepare('UPDATE users SET account_status = "active" WHERE id = :id')
        ->execute(['id' => (int)$verification['user_id']]);
    $pdo->commit();
} catch (Throwable $error) {
    $pdo->rollBack();
    http_response_code(500);
    echo 'Could not verify this account.';
    exit;
}

echo 'Your makerhatch account is verified. You can close this page and log in.';
