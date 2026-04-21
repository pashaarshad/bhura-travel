<?php
require_once 'includes/config.php';

// Check Authentication
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php?redirect=bucket-list.php");
    exit;
}

$success = '';
$error = '';

// Handle form submission
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $mobile = $_POST['mobile'] ?? '';
    $destinations = $_POST['destinations'] ?? '';
    $dates = $_POST['dates'] ?? '';
    $preferences = $_POST['preferences'] ?? '';
    
    if (empty($mobile) || empty($destinations)) {
        $error = "Mobile and Destinations are required.";
    } else {
        // Save to data/bucket_list.json
        $dataFile = __DIR__ . '/data/bucket_list.json';
        $bucketData = [];
        if (file_exists($dataFile)) {
            $json = file_get_contents($dataFile);
            $bucketData = json_decode($json, true) ?? [];
        }
        
        $newEntry = [
            'id' => uniqid('bl_'),
            'user_id' => $_SESSION['user_id'],
            'name' => $_SESSION['user_name'],
            'email' => $_SESSION['user_email'],
            'mobile' => $mobile,
            'destinations' => $destinations,
            'dates' => $dates,
            'preferences' => $preferences,
            'status' => 'Pending',
            'submitted_at' => date('Y-m-d H:i:s')
        ];
        
        $bucketData[] = $newEntry;
        
        if (file_put_contents($dataFile, json_encode($bucketData, JSON_PRETTY_PRINT))) {
            $success = "Your bucket list has been submitted successfully! Our agents will contact you shortly.";
        } else {
            $error = "Failed to submit. Please try again.";
        }
    }
}

// Fetch user data for pre-filling
$pdo = getDbConnection();
$stmt = $pdo->prepare("SELECT mobile FROM users WHERE id = ?");
$stmt->execute([$_SESSION['user_id']]);
$user = $stmt->fetch();
$mobile_val = $user['mobile'] ?? '';

// Fetch user's previous bucket list requests
$dataFile = __DIR__ . '/data/bucket_list.json';
$allBucketData = [];
if (file_exists($dataFile)) {
    $allBucketData = json_decode(file_get_contents($dataFile), true) ?? [];
}
$myBucketList = array_filter($allBucketData, function($item) {
    return isset($item['user_id']) && $item['user_id'] == $_SESSION['user_id'];
});
$myBucketList = array_reverse($myBucketList);
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Plan Your Bucket List - Bhuraro</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/css/style.css">
    <style>
        .bucket-hero { background: #0B3C5D; color: #fff; padding: 60px 20px; text-align: center; }
        .bucket-hero h1 { font-size: 36px; margin-bottom: 10px; }
        .bucket-hero p { font-size: 16px; opacity: 0.9; max-width: 600px; margin: 0 auto; line-height: 1.6; }
        .bucket-container { max-width: 700px; margin: -40px auto 60px; background: #fff; padding: 40px; border-radius: 12px; box-shadow: 0 10px 40px rgba(0,0,0,0.1); position: relative; z-index: 10; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-weight: 600; margin-bottom: 8px; color: #333; }
        .form-group input, .form-group textarea { width: 100%; padding: 14px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 15px; font-family: 'Inter', sans-serif; transition: 0.3s; }
        .form-group input:focus, .form-group textarea:focus { border-color: #00BCD4; outline: none; box-shadow: 0 0 0 3px rgba(0,188,212,0.1); }
        .bucket-submit { background: #00BCD4; color: #fff; border: none; padding: 16px 30px; border-radius: 8px; font-size: 16px; font-weight: 700; cursor: pointer; width: 100%; transition: 0.3s; }
        .bucket-submit:hover { background: #009eb3; transform: translateY(-2px); }
        .alert { padding: 15px; border-radius: 8px; font-weight: 500; margin-bottom: 20px; }
        .alert-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
        .alert-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
        
        .header-auth { display: flex; align-items: center; gap: 15px; }
        .user-welcome { font-size: 14px; font-weight: 600; color: #0B3C5D; }
        .btn-logout { font-size: 13px; color: #e74c3c; text-decoration: none; font-weight: 600; border: 1px solid #e74c3c; padding: 6px 12px; border-radius: 6px; }
        .btn-logout:hover { background: #e74c3c; color: #fff; }
    </style>
</head>
<body>

<header class="header" id="mainHeader">
    <div class="container">
        <div class="header-inner">
            <a href="index.php" class="header-logo"><img src="assets/images/logo_with_png.png" alt="Bhuraro Logo"></a>
            <nav class="header-nav">
                <a href="index.php" class="header-nav-link">Flights</a>
                <a href="cars.php" class="header-nav-link">Cars</a>
                <a href="tours.php" class="header-nav-link">Tours</a>
                <a href="bucket-list.php" class="header-nav-link active">Bucket List</a>
            </nav>
            <div class="header-actions">
                <div class="header-auth">
                    <span class="user-welcome">Hi, <?php echo htmlspecialchars($_SESSION['user_name']); ?></span>
                    <a href="logout.php" class="btn-logout">Logout</a>
                </div>
            </div>
        </div>
    </div>
</header>

<section class="bucket-hero">
    <div class="container">
        <h1>Plan Your Dream Bucket List</h1>
        <p>Tell us where you want to go, and our travel experts will design a perfectly customized itinerary just for you.</p>
    </div>
</section>

<div class="container">
    <div class="bucket-container">
        <?php if ($success): ?><div class="alert alert-success"><?php echo $success; ?></div><?php endif; ?>
        <?php if ($error): ?><div class="alert alert-error"><?php echo $error; ?></div><?php endif; ?>
        
        <form method="POST" action="">
            <div class="form-group">
                <label>Your Name</label>
                <input type="text" value="<?php echo htmlspecialchars($_SESSION['user_name']); ?>" disabled style="background: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>Email Address</label>
                <input type="email" value="<?php echo htmlspecialchars($_SESSION['user_email']); ?>" disabled style="background: #f5f5f5;">
            </div>
            <div class="form-group">
                <label>Mobile Number *</label>
                <input type="text" name="mobile" value="<?php echo htmlspecialchars($mobile_val); ?>" required placeholder="+1 234 567 890">
            </div>
            <div class="form-group">
                <label>Where do you want to go? (Destinations) *</label>
                <textarea name="destinations" rows="3" required placeholder="e.g. Bali, Paris, Tokyo, scaling Mount Everest..."></textarea>
            </div>
            <div class="form-group">
                <label>Expected Travel Dates or Month</label>
                <input type="text" name="dates" placeholder="e.g. Next Summer, December 2026, Flexible">
            </div>
            <div class="form-group">
                <label>Any special preferences? (Budget, Luxury, Adventure, Solo)</label>
                <textarea name="preferences" rows="3" placeholder="I want a 5-star hotel near the beach..."></textarea>
            </div>
            <button type="submit" class="bucket-submit">Submit My Bucket List</button>
        </form>
    </div>

    <?php if (!empty($myBucketList)): ?>
    <div class="bucket-container" style="margin-top: 0; padding-top: 30px;">
        <h3 style="margin-top:0; color:#0B3C5D; border-bottom:1px solid #e2e8f0; padding-bottom:15px; margin-bottom:20px; font-size:22px;">Your Past Requests</h3>
        <?php foreach($myBucketList as $req): ?>
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:20px; border-radius:10px; margin-bottom:15px;">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px;">
                    <h4 style="margin:0; color:#0A192F; font-size:16px;">🏝️ <?php echo htmlspecialchars($req['destinations']); ?></h4>
                    <span style="background:<?php echo ($req['status'] ?? 'Pending') === 'Pending' ? '#fef3c7' : '#dcfce3'; ?>; color:<?php echo ($req['status'] ?? 'Pending') === 'Pending' ? '#b45309' : '#166534'; ?>; padding:4px 10px; border-radius:20px; font-size:12px; font-weight:700;">
                        <?php echo htmlspecialchars($req['status'] ?? 'Pending'); ?>
                    </span>
                </div>
                <div style="font-size:14px; color:#475569; margin-bottom:6px;"><strong>Dates:</strong> <?php echo htmlspecialchars($req['dates'] ?: 'Flexible'); ?></div>
                <div style="font-size:14px; color:#475569; margin-bottom:4px;"><strong>Preferences:</strong> <?php echo htmlspecialchars($req['preferences'] ?: 'None'); ?></div>
                <div style="font-size:12px; color:#94a3b8; margin-top:12px;">Submitted on: <?php echo date('M d, Y', strtotime($req['submitted_at'])); ?></div>
            </div>
        <?php endforeach; ?>
    </div>
    <?php endif; ?>

</div>

<?php include 'includes/footer.php'; ?>

</body>
</html>
