<?php

declare(strict_types=1);

require_once __DIR__ . '/bootstrap.php';

function mh_save_upload(string $field, string $bucket, array $allowedMimeTypes, int $maxBytes): ?string
{
    if (!isset($_FILES[$field]) || $_FILES[$field]['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }

    if ($_FILES[$field]['error'] !== UPLOAD_ERR_OK) {
        mh_json(['ok' => false, 'error' => 'Upload failed'], 422);
    }

    if ($_FILES[$field]['size'] > $maxBytes) {
        mh_json(['ok' => false, 'error' => 'File is too large'], 422);
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($_FILES[$field]['tmp_name']);
    if (!in_array($mime, $allowedMimeTypes, true)) {
        mh_json(['ok' => false, 'error' => 'File type is not allowed'], 422);
    }

    $extensions = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp',
        'image/gif' => 'gif',
        'video/mp4' => 'mp4',
        'video/webm' => 'webm',
        'video/quicktime' => 'mov',
    ];

    $config = mh_config();
    $directory = $config['uploads'][$bucket] ?? null;
    if (!$directory) {
        mh_json(['ok' => false, 'error' => 'Upload bucket is not configured'], 500);
    }

    if (!is_dir($directory)) {
        mkdir($directory, 0755, true);
    }

    $filename = bin2hex(random_bytes(16)) . '.' . $extensions[$mime];
    $target = rtrim($directory, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . $filename;

    if (!move_uploaded_file($_FILES[$field]['tmp_name'], $target)) {
        mh_json(['ok' => false, 'error' => 'Could not save upload'], 500);
    }

    return 'uploads/' . basename($directory) . '/' . $filename;
}

