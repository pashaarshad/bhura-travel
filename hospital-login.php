<?php
/**
 * BHURARO — Hospital Partner Login
 * Hospitals log in with email + password to access their dashboard.
 */
session_start();
$pageTitle = 'Hospital Login — Bhuraro Partner Dashboard';
$metaDescription = 'Log in to your Bhuraro hospital partner dashboard to manage leads, profile, and billing.';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';
require_once 'includes/medical-db.php';
$db = initMedicalTables();

$error = '';

// Redirect if already logged in
if (!empty($_SESSION['hospital_id'])) {
    header('Location: hospital-dashboard.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['hospital_login'])) {
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';

    if (empty($email) || empty($password)) {
        $error = 'Please enter your email and password.';
    } else {
        $stmt = $db->prepare("SELECT * FROM hospitals WHERE email = ?");
        $stmt->execute([$email]);
        $hospital = $stmt->fetch();

        if ($hospital && password_verify($password, $hospital['password'])) {
            if ($hospital['status'] === 'pending') {
                $error = 'Your registration is still under review. You will receive an email once approved.';
            } elseif ($hospital['status'] === 'rejected') {
                $error = 'Your registration was not approved. Please contact support@bhuraro.com.';
            } elseif ($hospital['status'] === 'suspended') {
                $error = 'Your account is suspended. Contact support@bhuraro.com for assistance.';
            } else {
                // Login success
                $_SESSION['hospital_id'] = $hospital['id'];
                $_SESSION['hospital_name'] = $hospital['name'];
                $_SESSION['partner_id'] = $hospital['partner_id'];
                header('Location: hospital-dashboard.php');
                exit;
            }
        } else {
            $error = 'Invalid email or password.';
        }
    }
}
?>

<section class="treat-hero" style="padding:80px 0 60px;">
    <div class="container" style="text-align:center;">
        <div style="max-width:440px; margin:0 auto;">
            <div style="width:80px; height:80px; background:linear-gradient(135deg, #0A192F, #0F3460); border-radius:22px; display:flex; align-items:center; justify-content:center; margin:0 auto 24px; font-size:36px; box-shadow:0 12px 30px rgba(10,25,47,0.25);">🏥</div>
            <h1 style="font-size:32px; margin:0 0 8px;">Hospital Partner Login</h1>
            <p style="color:rgba(255,255,255,0.7); font-size:15px; margin:0;">Access your dashboard, manage leads & billing.</p>
        </div>
    </div>
</section>

<section class="med-section" style="padding:0 0 80px; margin-top:-30px;">
    <div class="container">
        <div style="max-width:440px; margin:0 auto; background:#fff; padding:40px; border-radius:20px; border:1px solid #E2E8F0; box-shadow:0 20px 40px rgba(10,25,47,0.06);">

            <?php if ($error): ?>
            <div style="background:#FEF2F2; color:#B91C1C; padding:14px 18px; border-radius:10px; margin-bottom:24px; font-weight:600; font-size:14px; border:1px solid #FECACA;">⚠️ <?php echo htmlspecialchars($error); ?></div>
            <?php endif; ?>

            <form method="POST">
                <div style="margin-bottom:20px;">
                    <label style="display:block; font-size:14px; font-weight:600; color:#334155; margin-bottom:8px;">Email Address</label>
                    <input type="email" name="email" required placeholder="contact@hospital.com" value="<?php echo htmlspecialchars($_POST['email'] ?? ''); ?>"
                        style="width:100%; padding:14px 18px; border:1.5px solid #E2E8F0; border-radius:12px; font-size:15px; background:#F8FAFC; transition:all 0.2s; outline:none; box-sizing:border-box;"
                        onfocus="this.style.borderColor='#00BCD4'; this.style.background='#fff'; this.style.boxShadow='0 0 0 3px rgba(0,188,212,0.12)';"
                        onblur="this.style.borderColor='#E2E8F0'; this.style.background='#F8FAFC'; this.style.boxShadow='none';">
                </div>
                <div style="margin-bottom:24px;">
                    <label style="display:block; font-size:14px; font-weight:600; color:#334155; margin-bottom:8px;">Password</label>
                    <input type="password" name="password" required placeholder="••••••••"
                        style="width:100%; padding:14px 18px; border:1.5px solid #E2E8F0; border-radius:12px; font-size:15px; background:#F8FAFC; transition:all 0.2s; outline:none; box-sizing:border-box;"
                        onfocus="this.style.borderColor='#00BCD4'; this.style.background='#fff'; this.style.boxShadow='0 0 0 3px rgba(0,188,212,0.12)';"
                        onblur="this.style.borderColor='#E2E8F0'; this.style.background='#F8FAFC'; this.style.boxShadow='none';">
                </div>
                <button type="submit" name="hospital_login"
                    style="width:100%; background:linear-gradient(135deg, #00BCD4, #0ea5e9); color:white; padding:16px; border:none; border-radius:12px; font-size:16px; font-weight:700; cursor:pointer; box-shadow:0 8px 20px rgba(14,165,233,0.2); transition:all 0.2s;"
                    onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 12px 24px rgba(14,165,233,0.3)';"
                    onmouseout="this.style.transform='none'; this.style.boxShadow='0 8px 20px rgba(14,165,233,0.2)';">
                    🔐 Login to Dashboard
                </button>
            </form>

            <div style="text-align:center; margin-top:24px; padding-top:20px; border-top:1px solid #F1F5F9;">
                <p style="font-size:14px; color:#64748B; margin:0 0 8px;">Don't have an account?</p>
                <a href="hospital-register.php" style="color:#0284C7; font-weight:700; text-decoration:none; font-size:15px;">Register Your Hospital →</a>
            </div>

            <div style="text-align:center; margin-top:16px;">
                <p style="font-size:13px; color:#94A3B8;">Need help? <a href="mailto:support@bhuraro.com" style="color:#0ea5e9; text-decoration:none;">support@bhuraro.com</a></p>
            </div>
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
