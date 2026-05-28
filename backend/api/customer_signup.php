<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';
require_once __DIR__ . '/../lib/upload.php';

mh_require_method('POST');
mh_reject_likely_bot_submission();

$name = mh_input_string('full_name', 120);
$username = mh_input_string('username', 80);
$email = mh_input_string('email', 190);
$password = mh_input_string('password', 255);
$businessPhone = mh_input_string('business_phone', 40, false);
$address = mh_input_string('address', 255, false);
$city = mh_input_string('city', 100, false);
$state = mh_input_string('state', 50, false);
$zip = mh_input_string('zip', 20, false);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    mh_json(['ok' => false, 'error' => 'Email is not valid'], 422);
}

if (mb_strlen($password) < 8) {
    mh_json(['ok' => false, 'error' => 'Password must be at least 8 characters'], 422);
}

$config = mh_config();
$avatarPath = mh_save_upload('profile_picture', 'profile_pictures', [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
], $config['uploads']['max_image_bytes']);

$pdo = mh_db();
$pdo->beginTransaction();

try {
    $stmt = $pdo->prepare(
        'INSERT INTO users (role, email, password_hash, display_name, username, avatar_path)
         VALUES (:role, :email, :password_hash, :display_name, :username, :avatar_path)'
    );
    $stmt->execute([
        'role' => 'customer',
        'email' => $email,
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        'display_name' => $name,
        'username' => $username,
        'avatar_path' => $avatarPath,
    ]);

    $userId = (int)$pdo->lastInsertId();
    $profile = $pdo->prepare(
        'INSERT INTO customer_profiles (user_id, business_phone, address_line, city, state_region, postal_code)
         VALUES (:user_id, :business_phone, :address_line, :city, :state_region, :postal_code)'
    );
    $profile->execute([
        'user_id' => $userId,
        'business_phone' => $businessPhone,
        'address_line' => $address,
        'city' => $city,
        'state_region' => $state,
        'postal_code' => $zip,
    ]);

    $pdo->commit();

    mh_login_user([
        'id' => $userId,
        'role' => 'customer',
        'email' => $email,
        'display_name' => $name,
    ]);

    $_SERVER['REQUEST_METHOD'] = 'GET';
    require __DIR__ . '/session.php';
} catch (PDOException $exception) {
    $pdo->rollBack();
    if ($exception->getCode() === '23000') {
        mh_json(['ok' => false, 'error' => 'Email or username already exists'], 409);
    }
    throw $exception;
}
