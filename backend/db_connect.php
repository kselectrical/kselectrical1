<?php
// db_connect.php - Smart & Robust Database Connection for KS Electrical and AC Services

// Disable mysqli throwing exceptions (essential for PHP 8.1+ compatibility)
@mysqli_report(MYSQLI_REPORT_OFF);

$host_name = $_SERVER['HTTP_HOST'] ?? 'localhost';
$is_local = ($host_name === 'localhost' || $host_name === '127.0.0.1');

$localhost = getenv('DB_HOST') ?: "127.0.0.1";
$username = getenv('DB_USER') ?: "root";
$password = getenv('DB_PASS') !== false ? getenv('DB_PASS') : ""; // Local XAMPP default
$dbname = getenv('DB_NAME') ?: "ks_billing";

// Load untracked local/production override file if present (recommended over hardcoding)
if (file_exists(__DIR__ . '/db_config.php')) {
    $cfg = include __DIR__ . '/db_config.php';
    if (is_array($cfg)) {
        $localhost = $cfg['host'] ?? $localhost;
        $username = $cfg['user'] ?? $username;
        $password = $cfg['pass'] ?? $password;
        $dbname = $cfg['name'] ?? $dbname;
    }
} elseif (!$is_local) {
    // Fallback InfinityFree credentials when running on live server without db_config.php
    $localhost = "sql301.infinityfree.com";
    $username = "if0_42168126";
    $password = "FpQLnmHHGj";
    $dbname = "if0_42168126_ks_billing";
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
            "<p style='font-size: 12px; color: #721c24; margin-top: 15px;'>Note: If you just created the account, it might take a few minutes for the database server to activate.</p>" .
            "</div>");
    }
}
@$connect->set_charset("utf8mb4");
?>