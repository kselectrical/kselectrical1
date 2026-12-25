<?php
// db_connect.php - Smart & Robust Database Connection for KS Electrical and AC Services
// Credentials are loaded strictly from environment variables, untracked backend/.env,
// or untracked backend/db_config.php. Never hardcode production passwords here.

// Disable mysqli throwing exceptions (essential for PHP 8.1+ compatibility)
@mysqli_report(MYSQLI_REPORT_OFF);

// Load simple KEY=VALUE pairs from untracked backend/.env if present
$env_file = __DIR__ . '/.env';
if (is_file($env_file) && is_readable($env_file)) {
    $lines = @file($env_file, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if (is_array($lines)) {
        foreach ($lines as $line) {
            $trimmed = trim($line);
            if ($trimmed === '' || strpos($trimmed, '#') === 0) {
                continue;
            }
            $eq_pos = strpos($trimmed, '=');
            if ($eq_pos === false) {
                continue;
            }
            $key = trim(substr($trimmed, 0, $eq_pos));
            $val = trim(substr($trimmed, $eq_pos + 1));
            $val = trim($val, "\"'");
            if ($key !== '' && getenv($key) === false) {
                putenv($key . '=' . $val);
                $_ENV[$key] = $val;
            }
        }
    }
}

$host_name = $_SERVER['HTTP_HOST'] ?? 'localhost';
$is_local = ($host_name === 'localhost' || $host_name === '127.0.0.1');

$localhost = getenv('DB_HOST') ?: ($is_local ? "127.0.0.1" : "");
$username = getenv('DB_USER') ?: ($is_local ? "root" : "");
$password = getenv('DB_PASS') !== false ? getenv('DB_PASS') : "";
$dbname = getenv('DB_NAME') ?: ($is_local ? "ks_billing" : "");

// Load untracked local/production override file if present (recommended on InfinityFree)
if (file_exists(__DIR__ . '/db_config.php')) {
    $cfg = include __DIR__ . '/db_config.php';
    if (is_array($cfg)) {
        $localhost = $cfg['host'] ?? $localhost;
        $username = $cfg['user'] ?? $username;
        $password = $cfg['pass'] ?? $password;
        $dbname = $cfg['name'] ?? $dbname;
    }
}

if (!$localhost || !$username || !$dbname) {
    http_response_code(500);
    die("<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 25px; border: 1px solid #dc3545; border-radius: 5px; background-color: #f8d7da; color: #721c24; text-align: center;'>" .
        "<h2>Database Configuration Missing</h2>" .
        "<p>Please configure untracked <code>backend/db_config.php</code> or <code>backend/.env</code> (see <code>db_config.example.php</code> / <code>.env.example</code>).</p>" .
        "</div>");
}

try {
    // Attempt connection
    $connect = @new mysqli($localhost, $username, $password, $dbname);
} catch (Exception $e) {
    $connect = null;
}

if (!$connect || $connect->connect_error) {
    // Fallback for local MAMP/WAMP with 'root' password
    if ($is_local) {
        try {
            $password = "root";
            $connect = @new mysqli($localhost, $username, $password, $dbname);
        } catch (Exception $e) {
            $connect = null;
        }
    }

    if (!$connect || $connect->connect_error) {
        $error_msg = ($is_local && $connect) ? $connect->connect_error : "Database service temporarily unavailable.";

        die("<div style='font-family: Arial, sans-serif; max-width: 600px; margin: 50px auto; padding: 25px; border: 1px solid #dc3545; border-radius: 5px; background-color: #f8d7da; color: #721c24; text-align: center;'>" .
            "<h2>Database Connection Failed (डेटाबेस कनेक्शन विफल)</h2>" .
            "<p>Could not connect to database server. Please ensure MySQL is running or your database credentials are active.</p>" .
            "<p>Error details: <b>" . htmlspecialchars($error_msg) . "</b></p>" .
            "</div>");
    }
}
@$connect->set_charset("utf8mb4");
?>
