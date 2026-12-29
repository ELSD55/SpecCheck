<?php
// Database settings. Override with environment variables, or create config.local.php
// (which returns the same array) and keep it out of version control.
$local = __DIR__ . '/config.local.php';
if (is_file($local)) {
    return require $local;
}
return [
    'db_host'   => getenv('SPECCHECK_DB_HOST') ?: '127.0.0.1',
    'db_name'   => getenv('SPECCHECK_DB_NAME') ?: 'speccheck',
    'db_user'   => getenv('SPECCHECK_DB_USER') ?: 'speccheck',
    'db_pass'   => getenv('SPECCHECK_DB_PASS') ?: '',
    // Required to record new prices via POST /api/prices.php. Leave empty to disable that endpoint.
    'admin_key' => getenv('SPECCHECK_ADMIN_KEY') ?: '',
];
