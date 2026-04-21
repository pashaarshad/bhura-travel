<?php
require_once 'includes/config.php';

// Redirect if already logged in
if (isset($_SESSION['user_id'])) {
    header("Location: index.php");
    exit;
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $mobile = trim($_POST['mobile'] ?? '');
    $password = $_POST['password'] ?? '';
    
    if (empty($name) || empty($email) || empty($password)) {
        $error = 'Please fill all required fields.';
    } else {
        $pdo = getDbConnection();
        // Check if email exists
        $stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            $error = 'Email already registered. Please login.';
        } else {
            $hashed = password_hash($password, PASSWORD_BCRYPT);
            $stmt = $pdo->prepare("INSERT INTO users (name, email, mobile, password) VALUES (?, ?, ?, ?)");
            if ($stmt->execute([$name, $email, $mobile, $hashed])) {
                $_SESSION['user_id'] = $pdo->lastInsertId();
                $_SESSION['user_name'] = $name;
                $_SESSION['user_email'] = $email;
                header("Location: " . (isset($_GET['redirect']) ? $_GET['redirect'] : "index.php"));
                exit;
            } else {
                $error = 'Something went wrong. Please try again.';
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Sign Up - Bhuraro</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
    <style>
        .auth-container { max-width: 400px; margin: 60px auto; padding: 40px; background: #fff; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .auth-container h2 { text-align: center; margin-bottom: 24px; color: #0B3C5D; }
        .auth-form-group { margin-bottom: 16px; }
        .auth-form-group label { display: block; margin-bottom: 8px; font-weight: 500; font-size: 14px; }
        .auth-form-group input { width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 8px; font-size: 15px; }
        .auth-btn { width: 100%; padding: 14px; background: #00BCD4; color: #fff; border: none; border-radius: 8px; font-weight: 600; font-size: 16px; cursor: pointer; transition: 0.3s; }
        .auth-btn:hover { background: #008ba3; }
        .auth-error { color: #e74c3c; margin-bottom: 16px; text-align: center; font-size: 14px; font-weight: 500; }
        .auth-links { text-align: center; margin-top: 20px; font-size: 14px; color: #666; }
        .auth-links a { color: #00BCD4; text-decoration: none; font-weight: 600; }
    </style>
</head>
<body style="background: #f7fbff; font-family: 'Inter', sans-serif;">
    <div class="auth-container">
        <h2>Create an Account</h2>
<?php if ($error): ?><div class="auth-error"><?php echo $error; ?></div><?php endif; ?>
        
        <p style="text-align: center; color: #666; font-size: 14px; margin-bottom: 24px;">
            Join us securely by verifying your Google account.
        </p>

        <!-- Google Sign-In SDK -->
        <script src="https://accounts.google.com/gsi/client" async defer></script>
        
        <center>
            <div id="g_id_onload"
                 data-client_id="<?php echo GOOGLE_CLIENT_ID; ?>"
                 data-context="signup"
                 data-ux_mode="popup"
                 data-login_uri="<?php echo rtrim(SITE_URL, '/'); ?>/auth-google.php"
                 data-auto_prompt="false">
            </div>

            <div class="g_id_signin"
                 data-type="standard"
                 data-shape="rectangular"
                 data-theme="outline"
                 data-text="signup_with"
                 data-size="large"
                 data-logo_alignment="left">
            </div>
        </center>
        
        <form id="google-auth-form" method="POST" action="auth-google.php" style="display: none;">
            <input type="hidden" name="credential" id="credential">
            <input type="hidden" name="redirect" value="<?php echo htmlspecialchars($_GET['redirect'] ?? 'index.php'); ?>">
        </form>

        <script>
            function handleCredentialResponse(response) {
                document.getElementById('credential').value = response.credential;
                document.getElementById('google-auth-form').submit();
            }
            
            window.onload = function () {
                google.accounts.id.initialize({
                    client_id: "<?php echo GOOGLE_CLIENT_ID; ?>",
                    callback: handleCredentialResponse
                });
                google.accounts.id.renderButton(
                    document.querySelector(".g_id_signin"),
                    { theme: "outline", size: "large", width: 320 }
                );
            };
        </script>

        <div class="auth-links">
            <a href="index.php">← Back to Home</a>
        </div>
    </div>
</body>
</html>
