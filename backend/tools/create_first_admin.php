<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "This script must be run from the command line.\n");
    exit(1);
}

$email = 'ryandewitt@gmail.com';
$password = getenv('FIRST_ADMIN_PASSWORD') ?: ($argv[1] ?? null);

if (!$password) {
    fwrite(STDERR, "Usage: FIRST_ADMIN_PASSWORD='StrongPassword123' php backend/tools/create_first_admin.php\n");
    exit(1);
}

if (strlen($password) < 12) {
    fwrite(STDERR, "Password must be at least 12 characters.\n");
    exit(1);
}

$stmt = mh_db()->prepare(
    'INSERT INTO users (role, email, password_hash, display_name, account_status)
     VALUES (:role, :email, :password_hash, :display_name, :account_status)
     ON DUPLICATE KEY UPDATE
       role = VALUES(role),
       password_hash = VALUES(password_hash),
       display_name = VALUES(display_name),
       account_status = VALUES(account_status)'
);
$stmt->execute([
    'role' => 'admin',
    'email' => $email,
    'password_hash' => password_hash($password, PASSWORD_DEFAULT),
    'display_name' => 'Ryan Dewitt',
    'account_status' => 'active',
]);

fwrite(STDOUT, "First admin ready: {$email}\n");
