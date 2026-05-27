<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';
require_once __DIR__ . '/../lib/upload.php';

mh_require_method('POST');
mh_reject_likely_bot_submission();

$user = mh_current_user();
if (!$user || $user['role'] !== 'customer') {
    mh_json(['ok' => false, 'error' => 'Customer login required'], 401);
}

$summary = mh_input_string('summary', 5000);
$budget = mh_input_string('budget_range', 80);
$timeline = mh_input_string('timeline_range', 40);
$quantity = max(1, (int)($_POST['quantity'] ?? 1));

$allowedTimelines = ['rush_24_hours', '48_hours', '3_days', '5_days', '7_days'];
if (!in_array($timeline, $allowedTimelines, true)) {
    mh_json(['ok' => false, 'error' => 'Timeline is not valid'], 422);
}

$config = mh_config();
$imagePath = mh_save_upload('reference_picture', 'request_images', [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/gif',
], $config['uploads']['max_image_bytes']);

$stmt = mh_db()->prepare(
    'INSERT INTO job_requests (customer_id, title, description, budget_range, timeline_range, quantity, reference_image_path, status)
     VALUES (:customer_id, :title, :description, :budget_range, :timeline_range, :quantity, :reference_image_path, :status)'
);
$stmt->execute([
    'customer_id' => $user['id'],
    'title' => mb_substr($summary, 0, 120),
    'description' => $summary,
    'budget_range' => $budget,
    'timeline_range' => $timeline,
    'quantity' => $quantity,
    'reference_image_path' => $imagePath,
    'status' => 'sent',
]);

mh_json(['ok' => true, 'job_request_id' => (int)mh_db()->lastInsertId()], 201);
