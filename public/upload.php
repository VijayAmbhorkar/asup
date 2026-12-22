<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

if (!isset($_FILES["file"]) || $_FILES["file"]["error"] !== UPLOAD_ERR_OK) {
    echo json_encode(["success" => false, "message" => "No file uploaded or upload error."]);
    exit;
}

$file = $_FILES["file"];
$maxSize = 5 * 1024 * 1024; // 5 MB limit
$allowedExts = ["png", "jpg", "jpeg", "webp", "pdf"];
$ext = strtolower(pathinfo($file["name"], PATHINFO_EXTENSION));

if (!in_array($ext, $allowedExts)) {
    echo json_encode(["success" => false, "message" => "Only PNG, JPG, WEBP, and PDF files are allowed."]);
    exit;
}

if ($file["size"] > $maxSize) {
    echo json_encode(["success" => false, "message" => "File size must be under 5 MB."]);
    exit;
}

$uploadDir = __DIR__ . "/uploads/";
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$fileName = "asup-" . time() . "-" . uniqid() . "." . $ext;
$targetPath = $uploadDir . $fileName;

if (move_uploaded_file($file["tmp_name"], $targetPath)) {
    $protocol = (!empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off") ? "https://" : "http://";
    $fileUrl = $protocol . $_SERVER["HTTP_HOST"] . "/uploads/" . $fileName;

    echo json_encode(["success" => true, "url" => $fileUrl]);
} else {
    echo json_encode(["success" => false, "message" => "Failed to save file on server."]);
}