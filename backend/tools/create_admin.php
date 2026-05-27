<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "This script must be run from the command line.\n");
    exit(1);
}

[$script, $email, $password, $name] = array_pad($argv, 4, null);

if (!$email || !$password || !$name) {
    fwrite(STDERR, "Usage: php backend/tools/create_admin.php admin@example.com 'StrongPassword123' 'Admin Name'\n");
    exit(1);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    fwrite(STDERR, "Email is not valid.\n");
    exit(1);
}

if (strlen($password) < 12) {
    fwrite(STDERR, "Password must be at least 12 characters.\n");
    exit(1);
}

$stmt = mh_db()->prepare(
    'INSERT INTO users (role, email, password_hash, display_name)
     VALUES (:role, :email, :password_hash, :display_name)'
);
$stmt->execute([
    'role' => 'admin',
    'email' => $email,
    'password_hash' => password_hash($password, PASSWORD_DEFAULT),
    'display_name' => $name,
]);

fwrite(STDOUT, "Admin user created: {$email}\n");

