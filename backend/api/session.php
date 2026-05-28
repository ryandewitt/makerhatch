<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

$sessionUser = mh_current_user();

if (!$sessionUser) {
    mh_json(['ok' => true, 'user' => null]);
}

$stmt = mh_db()->prepare(
    'SELECT u.id, u.role, u.email, u.display_name, u.username, u.avatar_path,
            cp.business_phone, cp.address_line, cp.city, cp.state_region, cp.postal_code
     FROM users u
     LEFT JOIN customer_profiles cp ON cp.user_id = u.id
     WHERE u.id = :id
     LIMIT 1'
);
$stmt->execute(['id' => $sessionUser['id']]);
$user = $stmt->fetch();

if (!$user) {
    mh_json(['ok' => true, 'user' => $sessionUser]);
}

mh_json([
    'ok' => true,
    'user' => [
        'id' => (int)$user['id'],
        'role' => $user['role'],
        'email' => $user['email'],
        'display_name' => $user['display_name'],
        'username' => $user['username'],
        'avatar_path' => $user['avatar_path'],
        'profile' => [
            'business_phone' => $user['business_phone'],
            'address' => $user['address_line'],
            'city' => $user['city'],
            'state' => $user['state_region'],
            'zip' => $user['postal_code'],
        ],
    ],
]);
