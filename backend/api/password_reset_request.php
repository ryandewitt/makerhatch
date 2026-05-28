<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('POST');

$email = mh_input_string('email', 190);
$genericMessage = 'If that account exists, reset instructions have been prepared.';

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    mh_json(['ok' => false, 'error' => 'Enter a valid email address'], 422);
}

$stmt = mh_db()->prepare('SELECT id, email FROM users WHERE email = :email LIMIT 1');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

if (!$user) {
    mh_json(['ok' => true, 'message' => $genericMessage]);
}

$token = bin2hex(random_bytes(32));
$tokenHash = hash('sha256', $token);
$expiresAt = (new DateTimeImmutable('+1 hour'))->format('Y-m-d H:i:s');

$db = mh_db();
$db->prepare('UPDATE password_resets SET used_at = NOW() WHERE user_id = :user_id AND used_at IS NULL')
    ->execute(['user_id' => (int)$user['id']]);

$insert = $db->prepare(
    'INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (:user_id, :token_hash, :expires_at)'
);
$insert->execute([
    'user_id' => (int)$user['id'],
    'token_hash' => $tokenHash,
    'expires_at' => $expiresAt,
]);

$logLine = sprintf(
    "[%s] Password reset for %s token=%s expires=%s\n",
    date('c'),
    $user['email'],
    $token,
    $expiresAt
);
@file_put_contents(__DIR__ . '/../../logs/password-reset.log', $logLine, FILE_APPEND | LOCK_EX);

$host = strtolower((string)($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? ''));
$isLocal = str_starts_with($host, '127.0.0.1') || str_starts_with($host, 'localhost');

$payload = ['ok' => true, 'message' => $genericMessage];
if ($isLocal) {
    $payload['debug_token'] = $token;
}

mh_json($payload);
