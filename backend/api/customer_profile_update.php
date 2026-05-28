<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';
require_once __DIR__ . '/../lib/upload.php';

mh_require_method('POST');
mh_reject_likely_bot_submission();

$user = mh_current_user();
if (!$user) {
    mh_json(['ok' => false, 'error' => 'Login required'], 401);
}

$name = mh_input_string('full_name', 120);
$username = mh_input_string('username', 80, false);
$email = mh_input_string('email', 190);
$password = mh_input_string('password', 255, false);
$businessPhone = mh_input_string('business_phone', 40, false);
$address = mh_input_string('address', 255, false);
$city = mh_input_string('city', 100, false);
$state = mh_input_string('state', 50, false);
$zip = mh_input_string('zip', 20, false);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    mh_json(['ok' => false, 'error' => 'Email is not valid'], 422);
}

if ($password !== null && mb_strlen($password) < 8) {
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
    $updateUserSql = 'UPDATE users SET email = :email, display_name = :display_name, username = :username';
    $params = [
        'id' => $user['id'],
        'email' => $email,
        'display_name' => $name,
        'username' => $username,
    ];

    if ($password !== null) {
        $updateUserSql .= ', password_hash = :password_hash';
        $params['password_hash'] = password_hash($password, PASSWORD_DEFAULT);
    }

    if ($avatarPath !== null) {
        $updateUserSql .= ', avatar_path = :avatar_path';
        $params['avatar_path'] = $avatarPath;
    }

    $updateUserSql .= ' WHERE id = :id';
    $stmt = $pdo->prepare($updateUserSql);
    $stmt->execute($params);

    $profileParams = [
        'user_id' => $user['id'],
        'business_phone' => $businessPhone,
        'address_line' => $address,
        'city' => $city,
        'state_region' => $state,
        'postal_code' => $zip,
    ];

    $profileExists = $pdo->prepare('SELECT id FROM customer_profiles WHERE user_id = :user_id LIMIT 1');
    $profileExists->execute(['user_id' => $user['id']]);

    if ($profileExists->fetch()) {
        $profile = $pdo->prepare(
            'UPDATE customer_profiles
             SET business_phone = :business_phone,
                 address_line = :address_line,
                 city = :city,
                 state_region = :state_region,
                 postal_code = :postal_code
             WHERE user_id = :user_id'
        );
    } else {
        $profile = $pdo->prepare(
            'INSERT INTO customer_profiles (user_id, business_phone, address_line, city, state_region, postal_code)
             VALUES (:user_id, :business_phone, :address_line, :city, :state_region, :postal_code)'
        );
    }

    $profile->execute($profileParams);

    $pdo->commit();

    mh_login_user([
        'id' => $user['id'],
        'role' => $user['role'],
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
