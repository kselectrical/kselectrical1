<?php
// auth_check.php - Restrict access to logged-in users & secure API endpoints
require_once 'session_start.php';

if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    $script = basename($_SERVER['SCRIPT_NAME'] ?? '');
    $is_api = str_starts_with($script, 'get_') || 
              str_starts_with($script, 'manage_') || 
              $script === 'submit_invoice.php' || 
              $script === 'update_booking_status.php' ||
              (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false);

    if ($is_api) {
        http_response_code(401);
        header('Content-Type: application/json');
        echo json_encode(['status' => 'error', 'message' => 'Unauthorized: Admin session required.']);
        exit;
    }

    header("Location: login.php");
    exit;
}
?>
