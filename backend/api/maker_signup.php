<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('POST');
mh_reject_likely_bot_submission();

function mh_slugify(string $value): string
{
    $slug = strtolower(trim((string)preg_replace('/[^a-z0-9]+/i', '-', $value), '-'));
    return mb_substr($slug, 0, 80);
}

function mh_bool_post(string $key): int
{
    return isset($_POST[$key]) && (string)$_POST[$key] === '1' ? 1 : 0;
}

function mh_multi_files(string $field): array
{
    if (!isset($_FILES[$field]) || !is_array($_FILES[$field]['name'])) {
        return [];
    }

    $files = [];
    foreach ($_FILES[$field]['name'] as $index => $name) {
        if ($_FILES[$field]['error'][$index] === UPLOAD_ERR_NO_FILE) {
            continue;
        }
        $files[] = [
            'name' => $name,
            'type' => $_FILES[$field]['type'][$index],
            'tmp_name' => $_FILES[$field]['tmp_name'][$index],
            'error' => $_FILES[$field]['error'][$index],
            'size' => $_FILES[$field]['size'][$index],
        ];
    }

    return array_slice($files, 0, 3);
}

function mh_save_portfolio_image(array $file, int $index): string
{
    if ($file['error'] !== UPLOAD_ERR_OK) {
        mh_json(['ok' => false, 'error' => 'Portfolio upload failed'], 422);
    }

    $config = mh_config();
    if ($file['size'] > $config['uploads']['max_image_bytes']) {
        mh_json(['ok' => false, 'error' => 'Portfolio photo is too large'], 422);
    }

    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $mime = $finfo->file($file['tmp_name']);
    if (!in_array($mime, ['image/jpeg', 'image/png', 'image/webp'], true)) {
        mh_json(['ok' => false, 'error' => 'Portfolio photo type is not allowed'], 422);
    }

    $dimensions = @getimagesize($file['tmp_name']);
    if (!$dimensions || (int)$dimensions[0] !== 720 || (int)$dimensions[1] !== 480) {
        mh_json(['ok' => false, 'error' => 'Portfolio photos must be cropped to 720x480'], 422);
    }

    $directory = $config['uploads']['portfolio_items'] ?? null;
    if (!$directory) {
        mh_json(['ok' => false, 'error' => 'Portfolio upload bucket is not configured'], 500);
    }

    if (!is_dir($directory)) {
        mkdir($directory, 0755, true);
    }

    $filename = bin2hex(random_bytes(16)) . '.jpg';
    $target = rtrim($directory, DIRECTORY_SEPARATOR) . DIRECTORY_SEPARATOR . $filename;
    if (!move_uploaded_file($file['tmp_name'], $target)) {
        mh_json(['ok' => false, 'error' => 'Could not save portfolio photo'], 500);
    }

    return 'uploads/' . basename($directory) . '/' . $filename;
}

function mh_prepare_email_verification(int $userId, string $email): array
{
    $token = bin2hex(random_bytes(32));
    $tokenHash = hash('sha256', $token);
    $expiresAt = (new DateTimeImmutable('+2 days'))->format('Y-m-d H:i:s');

    $db = mh_db();
    $db->prepare('UPDATE email_verifications SET verified_at = NOW() WHERE user_id = :user_id AND verified_at IS NULL')
        ->execute(['user_id' => $userId]);
    $db->prepare(
        'INSERT INTO email_verifications (user_id, token_hash, expires_at)
         VALUES (:user_id, :token_hash, :expires_at)'
    )->execute([
        'user_id' => $userId,
        'token_hash' => $tokenHash,
        'expires_at' => $expiresAt,
    ]);

    $baseUrl = rtrim((string)mh_config()['app']['base_url'], '/');
    $verifyUrl = $baseUrl . '/backend/api/verify_email.php?token=' . urlencode($token);
    $subject = 'Verify your makerhatch account';
    $body = "Welcome to makerhatch.\n\nVerify your maker account here:\n{$verifyUrl}\n\nThis link expires in 2 days.";
    $host = parse_url($baseUrl, PHP_URL_HOST) ?: 'makerhatch.local';
    $headers = "From: makerhatch <no-reply@{$host}>\r\n";
    $sent = @mail($email, $subject, $body, $headers);

    $logLine = sprintf("[%s] Maker verification for %s url=%s mail_sent=%s\n", date('c'), $email, $verifyUrl, $sent ? 'yes' : 'no');
    @file_put_contents(__DIR__ . '/../../logs/email-verification.log', $logLine, FILE_APPEND | LOCK_EX);

    return ['token' => $token, 'sent' => $sent];
}

$legalName = mh_input_string('legal_name', 120);
$shopName = mh_input_string('shop_name', 160);
$username = mh_input_string('username', 80);
$email = mh_input_string('email', 190);
$password = mh_input_string('password', 255);
$businessPhone = mh_input_string('business_phone', 40, false);
$address = mh_input_string('address', 255, false);
$city = mh_input_string('city', 100, false);
$state = mh_input_string('state', 50, false);
$zip = mh_input_string('zip', 20, false);
$slug = mh_slugify($username);

if ($slug === '') {
    mh_json(['ok' => false, 'error' => 'User name is required for your maker URL'], 422);
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    mh_json(['ok' => false, 'error' => 'Email is not valid'], 422);
}

if (mb_strlen($password) < 8) {
    mh_json(['ok' => false, 'error' => 'Password must be at least 8 characters'], 422);
}

$services = array_values(array_filter(array_map('trim', (array)($_POST['services'] ?? []))));
if (!$services) {
    mh_json(['ok' => false, 'error' => 'Choose at least one service'], 422);
}

$responseTimes = array_values(array_filter(array_map('trim', (array)($_POST['response_times'] ?? []))));
$portfolioFiles = mh_multi_files('portfolio_photos');

$pdo = mh_db();
$pdo->beginTransaction();

try {
    $userStmt = $pdo->prepare(
        'INSERT INTO users (role, email, password_hash, display_name, username, account_status)
         VALUES (:role, :email, :password_hash, :display_name, :username, :account_status)'
    );
    $userStmt->execute([
        'role' => 'maker',
        'email' => $email,
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        'display_name' => $legalName,
        'username' => $slug,
        'account_status' => 'pending',
    ]);

    $userId = (int)$pdo->lastInsertId();

    $makerStmt = $pdo->prepare(
        'INSERT INTO maker_profiles
          (user_id, shop_name, slug, business_phone, address_city, address_region, postal_code, offer_shipping, offer_training, availability_json, approval_status)
         VALUES
          (:user_id, :shop_name, :slug, :business_phone, :city, :state_region, :postal_code, :offer_shipping, :offer_training, :availability_json, :approval_status)'
    );
    $makerStmt->execute([
        'user_id' => $userId,
        'shop_name' => $shopName,
        'slug' => $slug,
        'business_phone' => $businessPhone,
        'city' => $city,
        'state_region' => $state,
        'postal_code' => $zip,
        'offer_shipping' => mh_bool_post('offer_shipping'),
        'offer_training' => mh_bool_post('offer_training'),
        'availability_json' => json_encode(['response_times' => $responseTimes], JSON_THROW_ON_ERROR),
        'approval_status' => 'pending',
    ]);

    $makerId = (int)$pdo->lastInsertId();

    foreach ($services as $service) {
        $serviceSlug = mh_slugify($service);
        $pdo->prepare('INSERT IGNORE INTO service_categories (name, slug) VALUES (:name, :slug)')
            ->execute(['name' => $service, 'slug' => $serviceSlug]);
        $categoryStmt = $pdo->prepare('SELECT id FROM service_categories WHERE slug = :slug LIMIT 1');
        $categoryStmt->execute(['slug' => $serviceSlug]);
        $categoryId = (int)$categoryStmt->fetchColumn();
        $pdo->prepare('INSERT IGNORE INTO maker_services (maker_id, category_id) VALUES (:maker_id, :category_id)')
            ->execute(['maker_id' => $makerId, 'category_id' => $categoryId]);
    }

    foreach ($portfolioFiles as $index => $file) {
        $path = mh_save_portfolio_image($file, $index);
        $pdo->prepare(
            'INSERT INTO portfolio_items (maker_id, title, image_path, description)
             VALUES (:maker_id, :title, :image_path, :description)'
        )->execute([
            'maker_id' => $makerId,
            'title' => 'Portfolio photo ' . ($index + 1),
            'image_path' => $path,
            'description' => null,
        ]);
    }

    $verification = mh_prepare_email_verification($userId, $email);

    $pdo->commit();

    mh_login_user([
        'id' => $userId,
        'role' => 'maker',
        'email' => $email,
        'display_name' => $legalName,
    ]);

    $host = strtolower((string)($_SERVER['HTTP_HOST'] ?? $_SERVER['SERVER_NAME'] ?? ''));
    $isLocal = str_starts_with($host, '127.0.0.1') || str_starts_with($host, 'localhost');
    $payload = [
        'ok' => true,
        'message' => $verification['sent']
            ? 'Maker listing created. Check your email to verify the account.'
            : 'Maker listing created. Verification email was prepared, but this server did not send mail.',
        'maker_url' => 'makerhatch/' . $slug,
        'user' => mh_current_user(),
    ];
    if ($isLocal) {
        $payload['debug_verification_token'] = $verification['token'];
    }

    mh_json($payload);
} catch (PDOException $exception) {
    $pdo->rollBack();
    if ($exception->getCode() === '23000') {
        mh_json(['ok' => false, 'error' => 'Email, username, or maker URL already exists'], 409);
    }
    throw $exception;
} catch (Throwable $exception) {
    $pdo->rollBack();
    throw $exception;
}
