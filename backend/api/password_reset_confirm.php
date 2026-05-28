<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('POST');

$token = mh_input_string('token', 128);
$password = mh_input_string('password', 255);
$passwordConfirm = mh_input_string('password_confirm', 255);

if ($password !== $passwordConfirm) {
    mh_json(['ok' => false, 'error' => 'Passwords do not match'], 422);
}

if (mb_strlen($password) < 10) {
    mh_json(['ok' => false, 'error' => 'Password must be at least 10 characters'], 422);
}

if (!preg_match('/^[a-f0-9]{64}$/i', $token)) {
    mh_json(['ok' => false, 'error' => 'Invalid reset token'], 422);
}

$tokenHash = hash('sha256', $token);
$db = mh_db();
$stmt = $db->prepare(
    'SELECT pr.id, pr.user_id, u.id AS account_id, u.role, u.email, u.display_name
     FROM password_resets pr
     JOIN users u ON u.id = pr.user_id
     WHERE pr.token_hash = :token_hash
       AND pr.used_at IS NULL
       AND pr.expires_at > NOW()
     LIMIT 1'
);
$stmt->execute(['token_hash' => $tokenHash]);
$reset = $stmt->fetch();

if (!$reset) {
    mh_json(['ok' => false, 'error' => 'Reset token is invalid or expired'], 422);
}

$db->beginTransaction();
try {
    $updateUser = $db->prepare('UPDATE users SET password_hash = :password_hash WHERE id = :user_id');
    $updateUser->execute([
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        'user_id' => (int)$reset['user_id'],
    ]);

    $updateReset = $db->prepare('UPDATE password_resets SET used_at = NOW() WHERE id = :id');
    $updateReset->execute(['id' => (int)$reset['id']]);

    $db->commit();
} catch (Throwable $error) {
    $db->rollBack();
    mh_json(['ok' => false, 'error' => 'Could not reset password'], 500);
}

mh_login_user([
    'id' => (int)$reset['account_id'],
    'role' => $reset['role'],
    'email' => $reset['email'],
    'display_name' => $reset['display_name'],
]);

mh_json([
    'ok' => true,
    'message' => 'Password reset. You are logged in now.',
    'user' => mh_current_user(),
]);
