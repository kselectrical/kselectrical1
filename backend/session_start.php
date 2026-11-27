<?php
// session_start.php - Secure and long-lasting session initialization

$session_dir = __DIR__ . '/sessions';
if (!file_exists($session_dir)) {
    @mkdir($session_dir, 0755, true);
    // Create .htaccess to prevent public access to session files
    @file_put_contents($session_dir . '/.htaccess', "Deny from all\n");
}

if (is_dir($session_dir) && is_writable($session_dir)) {
    ini_set('session.save_path', $session_dir);
}

// Set session lifetime to 30 days (2592000 seconds)
ini_set('session.gc_maxlifetime', 2592000);

if (session_status() === PHP_SESSION_NONE) {
    // Send session cookie that lasts for 30 days
    session_set_cookie_params([
        'lifetime' => 2592000,
        'path' => '/',
        'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off',
        'httponly' => true,
        'samesite' => 'Lax'
    ]);
    session_start();
}

if (!function_exists('csrf_token')) {
    function csrf_token(): string {
        if (empty($_SESSION['csrf_token'])) {
            $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
        }
        return $_SESSION['csrf_token'];
    }
}

if (!function_exists('verify_csrf_token')) {
    function verify_csrf_token(?string $token): bool {
        if (empty($_SESSION['csrf_token']) || empty($token)) {
            return false;
        }
        return hash_equals($_SESSION['csrf_token'], $token);
    }
}

if (!function_exists('ks_send_cors_headers')) {
    function ks_send_cors_headers(string $methods = 'POST, GET, OPTIONS'): void {
        $allowed_origins = [
            'https://www.kselectrical.in',
            'https://kselectrical.in',
            'https://billing.kselectrical.in',
            'http://localhost:5173',
            'http://localhost:3000',
            'http://127.0.0.1:5173',
        ];
        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
        if (in_array($origin, $allowed_origins, true)) {
            header("Access-Control-Allow-Origin: " . $origin);
            header("Vary: Origin");
            header("Access-Control-Allow-Credentials: true");
        }
        header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
        header("Access-Control-Allow-Methods: " . $methods);
    }
}
?>
