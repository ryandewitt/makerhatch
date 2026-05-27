<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';
require_once __DIR__ . '/../lib/upload.php';

mh_require_method('POST');

$user = mh_current_user();
if (!$user || $user['role'] !== 'admin') {
    mh_json(['ok' => false, 'error' => 'Admin login required'], 401);
}

$title = mh_input_string('title', 180);
$category = mh_input_string('category', 40);
$access = mh_input_string('access_level', 40);
$slug = strtolower(trim(preg_replace('/[^a-z0-9]+/i', '-', $title), '-'));

$allowedCategories = ['shipping_tips', 'landing_jobs', 'quote_calculator', 'maker_tools'];
$allowedAccess = ['free', 'maker_members', 'premium_makers', 'draft'];

if (!in_array($category, $allowedCategories, true) || !in_array($access, $allowedAccess, true)) {
    mh_json(['ok' => false, 'error' => 'Video category or access level is not valid'], 422);
}

$config = mh_config();
$videoPath = mh_save_upload('video_file', 'training_videos', [
    'video/mp4',
    'video/webm',
    'video/quicktime',
], $config['uploads']['max_video_bytes']);

$thumbnailPath = mh_save_upload('thumbnail_image', 'training_thumbnails', [
    'image/jpeg',
    'image/png',
    'image/webp',
], $config['uploads']['max_image_bytes']);

$stmt = mh_db()->prepare(
    'INSERT INTO training_videos (title, slug, category, access_level, video_path, thumbnail_path, status)
     VALUES (:title, :slug, :category, :access_level, :video_path, :thumbnail_path, :status)'
);
$stmt->execute([
    'title' => $title,
    'slug' => $slug,
    'category' => $category,
    'access_level' => $access,
    'video_path' => $videoPath,
    'thumbnail_path' => $thumbnailPath,
    'status' => $access === 'draft' ? 'draft' : 'published',
]);

mh_json(['ok' => true, 'training_video_id' => (int)mh_db()->lastInsertId()], 201);

