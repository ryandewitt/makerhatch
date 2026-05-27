<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('POST');

$email = mh_input_string('email', 190);
$password = mh_input_string('password', 255);

$stmt = mh_db()->prepare('SELECT id, role, email, password_hash, display_name FROM users WHERE email = :email LIMIT 1');
$stmt->execute(['email' => $email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    mh_json(['ok' => false, 'error' => 'Invalid email or password'], 401);
}

mh_login_user($user);
mh_json(['ok' => true, 'user' => mh_current_user()]);

