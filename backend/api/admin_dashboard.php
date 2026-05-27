<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('GET');
$admin = mh_require_admin();
$pdo = mh_db();

$customers = $pdo->query(
    "SELECT id, email, display_name, role, account_status, created_at
     FROM users
     WHERE role = 'customer'
     ORDER BY created_at DESC
     LIMIT 200"
)->fetchAll();

$makers = $pdo->query(
    "SELECT mp.id, mp.shop_name, mp.slug, mp.postal_code, mp.approval_status, mp.profile_views,
            mp.is_featured, mp.offer_shipping, u.email, u.account_status
     FROM maker_profiles mp
     JOIN users u ON u.id = mp.user_id
     ORDER BY mp.created_at DESC
     LIMIT 200"
)->fetchAll();

$reviews = $pdo->query(
    "SELECT r.id, r.gear_rating, r.body, r.moderation_status, mp.shop_name
     FROM reviews r
     JOIN maker_profiles mp ON mp.id = r.maker_id
     ORDER BY r.created_at DESC
     LIMIT 100"
)->fetchAll();

$metrics = [
    'users' => (int)$pdo->query('SELECT COUNT(*) FROM users')->fetchColumn(),
    'customers' => (int)$pdo->query("SELECT COUNT(*) FROM users WHERE role = 'customer'")->fetchColumn(),
    'makers' => (int)$pdo->query('SELECT COUNT(*) FROM maker_profiles')->fetchColumn(),
    'profile_views' => (int)$pdo->query('SELECT COALESCE(SUM(profile_views), 0) FROM maker_profiles')->fetchColumn(),
    'job_requests' => (int)$pdo->query('SELECT COUNT(*) FROM job_requests')->fetchColumn(),
];

$topMakers = $pdo->query(
    "SELECT mp.id, mp.shop_name, mp.profile_views, COUNT(l.id) AS lead_count
     FROM maker_profiles mp
     LEFT JOIN leads l ON l.maker_id = mp.id
     GROUP BY mp.id, mp.shop_name, mp.profile_views
     ORDER BY lead_count DESC, mp.profile_views DESC
     LIMIT 10"
)->fetchAll();

mh_json([
    'ok' => true,
    'admin' => $admin,
    'metrics' => $metrics,
    'customers' => $customers,
    'makers' => $makers,
    'reviews' => $reviews,
    'top_makers' => $topMakers,
]);
