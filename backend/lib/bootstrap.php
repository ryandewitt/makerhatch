<?php

declare(strict_types=1);

function mh_config(): array
{
    static $config = null;

    if ($config !== null) {
        return $config;
    }

    $configPath = __DIR__ . '/../config/config.php';
    if (!file_exists($configPath)) {
        $configPath = __DIR__ . '/../config/config.example.php';
    }

    $config = require $configPath;
    return $config;
}

function mh_start_session(): void
{
    $config = mh_config();
    if (session_status() === PHP_SESSION_NONE) {
        session_name($config['app']['session_name']);
        session_start();
    }
}

function mh_db(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $db = mh_config()['database'];
    $dsn = sprintf(
        'mysql:host=%s;port=%d;dbname=%s;charset=%s',
        $db['host'],
        $db['port'],
        $db['name'],
        $db['charset']
    );

    $pdo = new PDO($dsn, $db['user'], $db['password'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);

    return $pdo;
}

function mh_json(array $payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}

function mh_require_method(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        mh_json(['ok' => false, 'error' => 'Method not allowed'], 405);
    }
}

function mh_input_string(string $key, int $max = 255, bool $required = true): ?string
{
    $value = trim((string)($_POST[$key] ?? ''));
    if ($value === '') {
        if ($required) {
            mh_json(['ok' => false, 'error' => "{$key} is required"], 422);
        }
        return null;
    }

    if (mb_strlen($value) > $max) {
        mh_json(['ok' => false, 'error' => "{$key} is too long"], 422);
    }

    return $value;
}

function mh_reject_likely_bot_submission(): void
{
    $honeypot = trim((string)($_POST['website_url'] ?? ''));
    if ($honeypot !== '') {
        mh_json(['ok' => false, 'error' => 'Submission rejected'], 422);
    }

    $startedAt = (int)($_POST['form_started_at'] ?? 0);
    $elapsedMs = (int)(microtime(true) * 1000) - $startedAt;
    if ($startedAt <= 0 || $elapsedMs < 2500) {
        mh_json(['ok' => false, 'error' => 'Please wait a moment before submitting'], 422);
    }
}

function mh_current_user(): ?array
{
    mh_start_session();
    return $_SESSION['user'] ?? null;
}

function mh_login_user(array $user): void
{
    mh_start_session();
    session_regenerate_id(true);
    $_SESSION['user'] = [
        'id' => (int)$user['id'],
        'role' => $user['role'],
        'email' => $user['email'],
        'display_name' => $user['display_name'],
    ];
}

function mh_require_admin(): array
{
    $user = mh_current_user();
    if (!$user || ($user['role'] ?? null) !== 'admin') {
        mh_json(['ok' => false, 'error' => 'Admin login required'], 401);
    }

    return $user;
}
