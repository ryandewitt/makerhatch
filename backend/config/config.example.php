<?php

return [
    'app' => [
        'name' => 'makerhatch',
        'base_url' => 'https://makerhatch.contextc.com',
        'session_name' => 'makerhatch_session',
    ],
    'database' => [
        'host' => 'localhost',
        'port' => 3306,
        'name' => 'YOUR_DATABASE_NAME',
        'user' => 'YOUR_DATABASE_USER',
        'password' => 'YOUR_DATABASE_PASSWORD',
        'charset' => 'utf8mb4',
    ],
    'uploads' => [
        'profile_pictures' => __DIR__ . '/../../uploads/profile-pictures',
        'request_images' => __DIR__ . '/../../uploads/request-images',
        'portfolio_items' => __DIR__ . '/../../uploads/portfolio-items',
        'training_videos' => __DIR__ . '/../../uploads/training-videos',
        'training_thumbnails' => __DIR__ . '/../../uploads/training-thumbnails',
        'max_image_bytes' => 5242880,
        'max_video_bytes' => 104857600,
    ],
    'stripe' => [
        'secret_key' => 'sk_test_REPLACE_ME',
        'publishable_key' => 'pk_test_REPLACE_ME',
        'webhook_secret' => 'whsec_REPLACE_ME',
    ],
    'google' => [
        'maps_browser_key' => 'AIza_REPLACE_ME',
        'geocoding_server_key' => 'AIza_REPLACE_ME',
    ],
];
