<?php
// manage_services.php - Read/write services catalog to services.json
header('Content-Type: application/json');

require_once 'session_start.php';
ks_send_cors_headers('GET, POST, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    require_once 'auth_check.php';
}

$file = __DIR__ . '/services.json';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = file_get_contents("php://input");
    $data = json_decode($input, true);
    
    if ($data) {
        if (file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT))) {
            echo json_encode(['status' => 'success', 'message' => 'Services catalog saved.']);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Failed to write services file.']);
        }
    } else {
        echo json_encode(['status' => 'error', 'message' => 'Invalid JSON input.']);
    }
    exit;
}

// GET method
if (file_exists($file)) {
    $content = file_get_contents($file);
    echo $content;
} else {
    echo json_encode(['status' => 'not_found', 'message' => 'No services catalog saved yet.']);
}
?>
