<?php

declare(strict_types=1);

require_once __DIR__ . '/../lib/bootstrap.php';

mh_require_method('POST');
mh_start_session();
$_SESSION = [];
session_destroy();

mh_json(['ok' => true]);

