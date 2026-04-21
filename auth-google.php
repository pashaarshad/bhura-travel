<?php
require_once 'includes/config.php';

// Check if we received a credential token from Google
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['credential'])) {
    $jwt = $_POST['credential'];
    
    // Verify the JWT token via Google's tokeninfo endpoint
    $verifyUrl = "https://oauth2.googleapis.com/tokeninfo?id_token=" . $jwt;
    
    // Use cURL or file_get_contents
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $verifyUrl);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $response = curl_exec($ch);
    curl_close($ch);
    
    if ($response) {
        $payload = json_decode($response, true);
        
        // If the payload has email and sub (Google ID), it's valid
        if (isset($payload['email']) && isset($payload['sub'])) {
            $google_id = $payload['sub'];
            $email = $payload['email'];
            $name = $payload['name'] ?? 'Google User';
            
            $pdo = getDbConnection();
            
            // Check if user already exists
            $stmt = $pdo->prepare("SELECT id, name, email FROM users WHERE google_id = ? OR email = ?");
            $stmt->execute([$google_id, $email]);
            $user = $stmt->fetch();
            
            if ($user) {
                // User exists, just log them in
                // If they existed via email before, update their google_id
                if (empty($user['google_id'])) {
                    $update = $pdo->prepare("UPDATE users SET google_id = ? WHERE id = ?");
                    $update->execute([$google_id, $user['id']]);
                }
                $user_id = $user['id'];
                $user_name = $user['name'];
            } else {
                // User does not exist, create (signup)
                $insert = $pdo->prepare("INSERT INTO users (name, email, google_id, password) VALUES (?, ?, ?, 'google_oauth_no_pass')");
                if ($insert->execute([$name, $email, $google_id])) {
                    $user_id = $pdo->lastInsertId();
                    $user_name = $name;
                } else {
                    die("Failed to create account.");
                }
            }
            
            // Secure Session Variables
            $_SESSION['user_id'] = $user_id;
            $_SESSION['user_name'] = $user_name;
            $_SESSION['user_email'] = $email;
            
            // Redirect
            $redirect = $_POST['redirect'] ?? 'index.php';
            header("Location: " . $redirect);
            exit;
        } else {
            die("Invalid Google OAuth Token.");
        }
    } else {
        die("Could not reach Google to verify token.");
    }
} else {
    // Direct access not allowed
    header("Location: login.php");
    exit;
}
