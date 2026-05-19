<?php
session_start();
// Increase security layer
$pageTitle = 'Admin Dashboard - Bhuraro';
$metaRobots = 'noindex,nofollow';
require_once __DIR__ . '/includes/header.php';

// Handle Login
$login_error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['login_submit'])) {
    if (strtolower($_POST['username']) === 'raj' && ($_POST['password'] === 'Raj@7755' || $_POST['password'] === 'raj@7755')) {
        $_SESSION['admin_logged_in'] = true;
    } else {
        $login_error = 'Invalid Username or Password!';
    }
}

// Handle Logout
if (isset($_GET['logout'])) {
    session_destroy();
    header("Location: admin.php");
    exit;
}

// ---------------------------------------------------------
// IF NOT LOGGED IN: SHOW LOGIN PAGE
// ---------------------------------------------------------
if (empty($_SESSION['admin_logged_in'])):
    ?>
    <main style="background:linear-gradient(135deg, #f8fafc, #e2e8f0); min-height:100vh; display:flex; align-items:center; justify-content:center; padding:20px; font-family:'Inter', sans-serif;">
        <div style="background:white; padding:50px 40px; border-radius:24px; box-shadow:0 20px 40px rgba(10, 25, 47, 0.08); width:100%; max-width:420px; text-align:center; border:1px solid #f1f5f9;">
            <div style="width:70px; height:70px; background:linear-gradient(135deg, #0A192F, #112B50); border-radius:18px; display:flex; align-items:center; justify-content:center; margin:0 auto 20px auto; font-size:32px; box-shadow:0 10px 20px rgba(10, 25, 47, 0.15);">🔒</div>
            <h1 style="color:#0A192F; font-size:28px; font-weight:800; margin:0 0 8px 0;">Admin Portal</h1>
            <p style="color:#64748b; font-size:15px; margin:0 0 30px 0;">Sign in to access the Bhuraro dashboard.</p>

            <?php if ($login_error): ?>
                <div style="background:#fef2f2; color:#b91c1c; padding:14px; border-radius:12px; margin-bottom:25px; font-weight:600; font-size:14px; display:flex; align-items:center; justify-content:center; gap:8px;">⚠️ <?php echo $login_error; ?></div>
            <?php endif; ?>

            <form method="POST" action="admin.php" style="display:flex; flex-direction:column; gap:20px;">
                <div style="text-align:left;">
                    <label style="display:block; font-size:14px; font-weight:600; color:#334155; margin-bottom:8px;">Username</label>
                    <input type="text" name="username" placeholder="e.g. Raj" required style="width:100%; padding:15px 18px; border:1px solid #cbd5e1; border-radius:12px; font-size:15px; background:#f8fafc; transition:all 0.2s; outline:none;" onfocus="this.style.borderColor='#0ea5e9'; this.style.background='white'; this.style.boxShadow='0 0 0 3px rgba(14, 165, 233, 0.15)';" onblur="this.style.borderColor='#cbd5e1'; this.style.background='#f8fafc'; this.style.boxShadow='none';">
                </div>
                <div style="text-align:left;">
                    <label style="display:block; font-size:14px; font-weight:600; color:#334155; margin-bottom:8px;">Secure Password</label>
                    <input type="password" name="password" placeholder="••••••••" required style="width:100%; padding:15px 18px; border:1px solid #cbd5e1; border-radius:12px; font-size:15px; background:#f8fafc; transition:all 0.2s; outline:none;" onfocus="this.style.borderColor='#0ea5e9'; this.style.background='white'; this.style.boxShadow='0 0 0 3px rgba(14, 165, 233, 0.15)';" onblur="this.style.borderColor='#cbd5e1'; this.style.background='#f8fafc'; this.style.boxShadow='none';">
                </div>
                <button type="submit" name="login_submit" style="background:linear-gradient(135deg, #00BCD4, #0ea5e9); color:white; padding:16px; border:none; border-radius:12px; font-size:16px; font-weight:700; cursor:pointer; margin-top:10px; box-shadow:0 8px 16px rgba(14, 165, 233, 0.2); transition:transform 0.2s;" onmouseover="this.style.transform='translateY(-2px)';" onmouseout="this.style.transform='none';">Secure Login</button>
            </form>
        </div>
    </main>
    <?php require_once __DIR__ . '/includes/footer.php'; exit; endif; ?>

<?php
// ---------------------------------------------------------
// LOGGED IN SECURE ADMIN PANEL
// ---------------------------------------------------------
$db = getDbConnection();
require_once __DIR__ . '/includes/medical-db.php';
initMedicalTables();

// Create DB if missing
$db->exec("
CREATE TABLE IF NOT EXISTS blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    slug VARCHAR(255) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    type VARCHAR(50) DEFAULT 'article',
    destination VARCHAR(100),
    author VARCHAR(100),
    read_time VARCHAR(50),
    excerpt TEXT,
    content LONGTEXT,
    image VARCHAR(255),
    keywords VARCHAR(255),
    published_at DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
");

// Fetch DB Counters
$stmt = $db->query("SELECT COUNT(*) as unique_count FROM blogs");
$total_blogs = $stmt->fetch()['unique_count'] ?? 0;

// Fetch Stories Counter
$storiesFile = __DIR__ . '/data/user_stories.json';
$total_stories = 0;
if (file_exists($storiesFile)) {
    $storiesData = json_decode(file_get_contents($storiesFile), true);
    if (is_array($storiesData)) $total_stories = count($storiesData);
}

$success_msg = '';
$error_msg = '';

// Handle Post Submission
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['publish_post'])) {
    $title = trim($_POST['title'] ?? '');
    $author = trim($_POST['author'] ?? '');
    $type = trim($_POST['type'] ?? 'article');
    $destination = trim($_POST['destination'] ?? '');
    $read_time = trim($_POST['read_time'] ?? '5 min read');
    $keywords = trim($_POST['keywords'] ?? '');
    $excerpt = trim($_POST['excerpt'] ?? '');
    $content = trim($_POST['content'] ?? '');
    $slug = strtolower(preg_replace('/[^a-zA-Z0-9]+/', '-', $title));
    $published_at = date('Y-m-d');

    $image_path = '';
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $upload_dir = __DIR__ . '/assets/images/blog/';
        if (!is_dir($upload_dir)) mkdir($upload_dir, 0777, true);
        $filename = time() . '_' . basename($_FILES['image']['name']);
        if (move_uploaded_file($_FILES['image']['tmp_name'], $upload_dir . $filename)) {
            $image_path = 'assets/images/blog/' . $filename;
        }
    }
    if (!$image_path && !empty($_POST['image_url'])) $image_path = trim($_POST['image_url']);

    if (empty($title) || empty($content)) {
        $error_msg = 'Title and Content are required fields.';
    } else {
        try {
            $stmt = $db->prepare("INSERT INTO blogs (slug, title, type, destination, author, read_time, excerpt, content, image, keywords, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$slug, $title, $type, $destination, $author, $read_time, $excerpt, $content, $image_path, $keywords, $published_at]);
            $success_msg = 'Blog post successfully created!';
            $total_blogs++; // Update counter immediately
        } catch (PDOException $e) {
            $error_msg = 'Database error: ' . $e->getMessage();
        }
    }
}

// Handle Post Deletion (Blogs)
if (isset($_GET['delete_id'])) {
    $del_id = (int)$_GET['delete_id'];
    try {
        $stmt = $db->prepare("DELETE FROM blogs WHERE id = ?");
        $stmt->execute([$del_id]);
        $success_msg = 'Article deleted successfully!';
        $stmt = $db->query("SELECT COUNT(*) as unique_count FROM blogs");
        $total_blogs = $stmt->fetch()['unique_count'] ?? 0;
    } catch (PDOException $e) {
        $error_msg = 'Database error: ' . $e->getMessage();
    }
}

// Handle Story Submission (Admin Manual Add)
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['add_story_submit'])) {
    $name = trim($_POST['name'] ?? 'Admin');
    $destination = trim($_POST['destination'] ?? '');
    $trip_type = trim($_POST['trip_type'] ?? 'Solo');
    $title = trim($_POST['title'] ?? '');
    $story_text = trim($_POST['story'] ?? '');
    $rating = (int)($_POST['rating'] ?? 5);

    if (file_exists($storiesFile)) {
        $stories = json_decode(file_get_contents($storiesFile), true);
        if (!is_array($stories)) $stories = [];

        $stories[] = [
            'id' => 'story-' . uniqid(),
            'name' => $name,
            'email' => 'admin@bhuraro.com',
            'destination' => $destination,
            'trip_type' => $trip_type,
            'title' => $title,
            'story' => $story_text,
            'rating' => $rating,
            'created_at' => date(DATE_ATOM)
        ];

        file_put_contents($storiesFile, json_encode(array_values($stories), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
        $success_msg = 'New community story added successfully!';
        $total_stories = count($stories);
    }
}

// Handle Stories Deletion
if (isset($_GET['delete_story'])) {
    $del_id = $_GET['delete_story'];
    if (file_exists($storiesFile)) {
        $stories = json_decode(file_get_contents($storiesFile), true);
        if (is_array($stories)) {
            $initialCount = count($stories);
            $stories = array_filter($stories, function($s) use ($del_id) { return isset($s['id']) && $s['id'] !== $del_id; });
            
            if (count($stories) < $initialCount) {
                file_put_contents($storiesFile, json_encode(array_values($stories), JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
                $success_msg = 'User travel story deleted securely!';
                $total_stories = count($stories);
            }
        }
    }
}
// Handle Bucket List Status Update
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_bucket_status'])) {
    $req_id = $_POST['req_id'];
    $new_status = $_POST['status'];
    $bucketFile = __DIR__ . '/data/bucket_list.json';
    if (file_exists($bucketFile)) {
        $bData = json_decode(file_get_contents($bucketFile), true);
        if (is_array($bData)) {
            foreach ($bData as &$req) {
                if ($req['id'] === $req_id) {
                    $req['status'] = $new_status;
                    break;
                }
            }
            file_put_contents($bucketFile, json_encode(array_values($bData), JSON_PRETTY_PRINT));
            $success_msg = 'Bucket list status updated to ' . htmlspecialchars($new_status) . '!';
        }
    }
}

$current_view = $_GET['view'] ?? 'dashboard';
?>

<main style="background:#f4f7fa; min-height:calc(100vh - 80px); padding: 50px 20px; font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;">
    <div class="container" style="max-width: 1200px; display:flex; gap: 40px; align-items: flex-start;">

        <!-- Premium Sidebar Navigation -->
        <aside style="width: 280px; background:white; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); overflow:hidden; position:sticky; top:20px;">
            <div style="background:linear-gradient(135deg, #0A192F, #112B50); color:white; padding:30px 25px; text-align:center;">
                <div style="width:60px; height:60px; background:rgba(255,255,255,0.1); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 15px auto; font-size:24px;">👑</div>
                <h3 style="margin:0; font-size:20px; font-weight:700;">Raj</h3>
                <p style="margin:5px 0 0 0; font-size:13px; color:#94a3b8; text-transform:uppercase; letter-spacing:1px; font-weight:600;">Super Admin</p>
            </div>
            <ul style="list-style:none; margin:0; padding:15px 0;">
                <li style="position:relative;"><a href="?view=dashboard" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo $current_view === 'dashboard' ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'dashboard'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">📊</span> Dashboard Overview
                </a></li>
                <li style="position:relative;"><a href="?view=publish" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo $current_view === 'publish' ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'publish'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">✍️</span> Publish Article
                </a></li>
                <li style="position:relative;"><a href="?view=manage" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo $current_view === 'manage' ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'manage'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">📚</span> Manage Articles
                </a></li>
                <li style="position:relative;"><a href="?view=stories" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo ($current_view === 'stories' || $current_view === 'add-story') ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'stories' || $current_view === 'add-story'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">🎒</span> Manage Stories
                </a></li>
                <li style="position:relative;"><a href="?view=bucketlist" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo ($current_view === 'bucketlist') ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'bucketlist'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">🧳</span> Bucket Lists
                </a></li>
                <li style="position:relative;"><a href="?view=hospitals" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo ($current_view === 'hospitals') ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'hospitals'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">🏥</span> Hospitals
                </a></li>
                <li style="position:relative;"><a href="?view=medical-leads" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo ($current_view === 'medical-leads') ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'medical-leads'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">📩</span> Medical Leads
                </a></li>
                <li style="position:relative;"><a href="?view=partnerships" style="display:flex; align-items:center; gap:12px; padding:16px 25px; text-decoration:none; font-size:15px; transition:all 0.2s; <?php echo ($current_view === 'partnerships') ? 'color:#0A192F; background:#f0f9ff; font-weight:700;' : 'color:#475569; font-weight:600;'; ?>">
                    <?php if ($current_view === 'partnerships'): ?><div style="position:absolute; left:0; top:0; bottom:0; width:4px; background:#00BCD4; border-radius:0 4px 4px 0;"></div><?php endif; ?><span style="font-size:18px;">🤝</span> Partnership IDs
                </a></li>
                <li style="margin-top:20px; padding-top:20px; border-top:1px solid #f1f5f9;"><a href="?logout=1" style="display:flex; align-items:center; gap:12px; padding:16px 25px; color:#ef4444; text-decoration:none; font-weight:600; font-size:15px; transition:all 0.2s;"><span style="font-size:18px;">🚪</span> Secure Logout</a></li>
            </ul>
        </aside>

        <!-- Main Workspace -->
        <div style="flex:1;">

            <!-- Sleek KPI Dashboard -->
            <?php if ($current_view === 'dashboard'): ?>
            <div style="display:flex; gap:25px; margin-bottom:40px;">
                <div style="flex:1; background:white; padding:30px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); display:flex; align-items:center; justify-content:space-between; border: 1px solid #f1f5f9;">
                    <div>
                        <h4 style="margin:0 0 8px 0; font-size:13px; color:#64748b; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Total Published</h4>
                        <div style="display:flex; align-items:baseline; gap:8px;">
                            <span style="font-size:42px; font-weight:800; color:#0A192F; line-height:1;"><?php echo $total_blogs; ?></span>
                            <span style="font-size:14px; font-weight:600; color:#10b981;">Live Posts ✨</span>
                        </div>
                    </div>
                </div>

                <div style="flex:1; background:white; padding:30px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); display:flex; align-items:center; justify-content:space-between; border: 1px solid #f1f5f9;">
                    <div>
                        <h4 style="margin:0 0 8px 0; font-size:13px; color:#64748b; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Stories Submitted</h4>
                        <div style="display:flex; align-items:baseline; gap:8px;">
                            <span style="font-size:42px; font-weight:800; color:#0A192F; line-height:1;"><?php echo $total_stories; ?></span>
                            <span style="font-size:14px; font-weight:600; color:#0ea5e9;">UGC ✨</span>
                        </div>
                    </div>
                </div>

                <div style="flex:1; background:white; padding:30px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); display:flex; align-items:center; justify-content:space-between; border: 1px solid #f1f5f9;">
                    <div>
                        <h4 style="margin:0 0 8px 0; font-size:13px; color:#64748b; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Bucket Lists</h4>
                        <div style="display:flex; align-items:baseline; gap:8px;">
                            <span style="font-size:42px; font-weight:800; color:#0A192F; line-height:1;"><?php echo count(json_decode(@file_get_contents(__DIR__ . '/data/bucket_list.json') ?: '[]', true)); ?></span>
                            <span style="font-size:14px; font-weight:600; color:#f59e0b;">Requests 🧳</span>
                        </div>
                    </div>
                </div>
            </div>
            <!-- Medical Tourism KPIs -->
            <div style="display:flex; gap:25px; margin-bottom:40px;">
                <div style="flex:1; background:white; padding:30px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div>
                        <h4 style="margin:0 0 8px 0; font-size:13px; color:#64748b; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Hospitals</h4>
                        <div style="display:flex; align-items:baseline; gap:8px;">
                            <span style="font-size:42px; font-weight:800; color:#0A192F; line-height:1;"><?php echo $db->query("SELECT COUNT(*) FROM hospitals")->fetchColumn(); ?></span>
                            <span style="font-size:14px; font-weight:600; color:#10b981;">Registered 🏥</span>
                        </div>
                    </div>
                </div>
                <div style="flex:1; background:white; padding:30px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div>
                        <h4 style="margin:0 0 8px 0; font-size:13px; color:#64748b; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Medical Leads</h4>
                        <div style="display:flex; align-items:baseline; gap:8px;">
                            <span style="font-size:42px; font-weight:800; color:#0A192F; line-height:1;"><?php echo $db->query("SELECT COUNT(*) FROM medical_inquiries")->fetchColumn(); ?></span>
                            <span style="font-size:14px; font-weight:600; color:#8B5CF6;">Inquiries 📩</span>
                        </div>
                    </div>
                </div>
                <div style="flex:1; background:white; padding:30px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div>
                        <h4 style="margin:0 0 8px 0; font-size:13px; color:#64748b; text-transform:uppercase; letter-spacing:1px; font-weight:700;">Pending Approval</h4>
                        <div style="display:flex; align-items:baseline; gap:8px;">
                            <span style="font-size:42px; font-weight:800; color:#0A192F; line-height:1;"><?php echo $db->query("SELECT COUNT(*) FROM hospitals WHERE status='pending'")->fetchColumn(); ?></span>
                            <span style="font-size:14px; font-weight:600; color:#f59e0b;">Hospitals ⏳</span>
                        </div>
                    </div>
                </div>
            </div>
            <?php endif; ?>

            <?php if ($current_view === 'manage'): ?>
                <?php
                $stmt = $db->query("SELECT * FROM blogs ORDER BY id DESC");
                $articles = $stmt->fetchAll();
                ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0;">
                        <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">Manage Articles</h2>
                        <p style="color:#64748b; margin:0; font-size:15px;">View and manage all published blog posts.</p>
                    </div>
                    <?php if($success_msg): ?>
                        <div style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; padding:18px 24px; border-radius:10px; margin-bottom:25px; font-weight:600; display:flex; align-items:center; gap:12px;"><span style="font-size:20px;">✅</span> <?php echo $success_msg; ?></div>
                    <?php endif; ?>
                    <div style="overflow-x:auto;">
                        <table style="width:100%; border-collapse:collapse; text-align:left;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0;">
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">Title</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">Author</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">Date</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px; text-align:right;">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($articles as $article): ?>
                                <tr style="border-bottom:1px solid #f1f5f9; transition:background 0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
                                    <td style="padding:16px; color:#0A192F; font-weight:600; font-size:15px;"><?php echo htmlspecialchars($article['title']); ?></td>
                                    <td style="padding:16px; color:#64748b; font-size:14px;"><?php echo htmlspecialchars($article['author']); ?></td>
                                    <td style="padding:16px; color:#64748b; font-size:14px;"><?php echo $article['published_at']; ?></td>
                                    <td style="padding:16px; text-align:right;">
                                        <a href="?view=manage&delete_id=<?php echo $article['id']; ?>" onclick="return confirm('Are you sure you want to delete this article?');" style="background:#fee2e2; color:#ef4444; padding:8px 12px; border-radius:6px; font-size:13px; font-weight:600; text-decoration:none; display:inline-block;">Delete</a>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                </div>

            <?php elseif ($current_view === 'stories'): ?>
                <?php
                $userStories = [];
                if (file_exists($storiesFile)) {
                    $storiesData = json_decode(file_get_contents($storiesFile), true);
                    if (is_array($storiesData)) $userStories = array_reverse($storiesData); // newest first
                }
                ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center;">
                        <div>
                            <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">Manage User Stories</h2>
                            <p style="color:#64748b; margin:0; font-size:15px;">View and moderate travel stories submitted by community users.</p>
                        </div>
                        <a href="?view=add-story" style="background:#00BCD4; color:white; padding:12px 20px; border-radius:10px; text-decoration:none; font-weight:700; font-size:14px; box-shadow:0 4px 10px rgba(0, 188, 212, 0.3);">+ Add New Story</a>
                    </div>
                    <?php if($success_msg): ?>
                        <div style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; padding:18px 24px; border-radius:10px; margin-bottom:25px; font-weight:600; display:flex; align-items:center; gap:12px;"><span style="font-size:20px;">✅</span> <?php echo $success_msg; ?></div>
                    <?php endif; ?>
                    <div style="overflow-x:auto;">
                        <table style="width:100%; border-collapse:collapse; text-align:left;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0;">
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">Story Title</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">User</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">Destination</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px;">Rating</th>
                                    <th style="padding:16px; color:#475569; font-weight:700; font-size:14px; text-align:right;">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($userStories as $story): ?>
                                <tr style="border-bottom:1px solid #f1f5f9; transition:background 0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
                                    <td style="padding:16px; color:#0A192F; font-weight:600; font-size:15px;"><?php echo htmlspecialchars($story['title'] ?? 'N/A'); ?></td>
                                    <td style="padding:16px; color:#64748b; font-size:14px;"><?php echo htmlspecialchars($story['name'] ?? 'Guest'); ?></td>
                                    <td style="padding:16px; color:#64748b; font-size:14px;"><?php echo htmlspecialchars($story['destination'] ?? 'N/A'); ?></td>
                                    <td style="padding:16px; color:#f59e0b; font-size:14px;"><?php echo str_repeat('★', max(1, min(5, (int)($story['rating'] ?? 5)))); ?></td>
                                    <td style="padding:16px; text-align:right;">
                                        <a href="?view=stories&delete_story=<?php echo urlencode($story['id']); ?>" onclick="return confirm('Are you sure you want to delete this user story? This cannot be undone.');" style="background:#fee2e2; color:#ef4444; padding:8px 12px; border-radius:6px; font-size:13px; font-weight:600; text-decoration:none; display:inline-block;">Delete</a>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                                <?php if(empty($userStories)): ?>
                                    <tr><td colspan="5" style="padding:30px; text-align:center; color:#64748b;">No user stories found.</td></tr>
                                <?php endif; ?>
                            </tbody>
                        </table>
                    </div>
                </div>

            <?php elseif ($current_view === 'add-story'): ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0;">
                        <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">Add New Community Story</h2>
                        <p style="color:#64748b; margin:0; font-size:15px;">Manually add a high-quality travel story to the feed.</p>
                    </div>

                    <form method="POST" action="admin.php?view=stories">
                        <div class="admin-row">
                            <div class="admin-col">
                                <label class="admin-label">User / Pen Name</label>
                                <input type="text" name="name" class="admin-input" placeholder="e.g. Travel Enthusiast" required>
                            </div>
                            <div class="admin-col">
                                <label class="admin-label">Destination</label>
                                <input type="text" name="destination" class="admin-input" placeholder="e.g. Goa, India" required>
                            </div>
                        </div>
                        <div class="admin-row">
                            <div class="admin-col">
                                <label class="admin-label">Trip Type</label>
                                <select name="trip_type" class="admin-input">
                                    <option value="Solo">Solo 🧘</option>
                                    <option value="Couple">Couple 💑</option>
                                    <option value="Family">Family 👨‍👩‍👧‍👦</option>
                                    <option value="Friends Group">Friends 🍻</option>
                                </select>
                            </div>
                            <div class="admin-col">
                                <label class="admin-label">Star Rating (1-5)</label>
                                <select name="rating" class="admin-input">
                                    <option value="5">5 Stars ★★★★★</option>
                                    <option value="4">4 Stars ★★★★☆</option>
                                    <option value="3">3 Stars ★★★☆☆</option>
                                    <option value="2">2 Stars ★★☆☆☆</option>
                                    <option value="1">1 Star ★☆☆☆☆</option>
                                </select>
                            </div>
                        </div>
                        <div style="margin-bottom:25px;">
                            <label class="admin-label">Story Title</label>
                            <input type="text" name="title" class="admin-input" required placeholder="Catchy title...">
                        </div>
                        <div style="margin-bottom:30px;">
                            <label class="admin-label">Story Content</label>
                            <textarea name="story" class="admin-input" required rows="8" placeholder="The full travel experience..."></textarea>
                        </div>
                        <div style="display:flex; justify-content:flex-end; gap:15px;">
                            <a href="?view=stories" style="padding:16px 25px; border-radius:10px; color:#64748b; text-decoration:none; font-weight:600;">Cancel</a>
                            <button type="submit" name="add_story_submit" style="background:linear-gradient(135deg, #00BCD4, #0ea5e9); color:white; padding:16px 36px; border:none; border-radius:10px; font-weight:700; cursor:pointer;">💾 Save Story</button>
                        </div>
                    </form>
                </div>

            <?php elseif ($current_view === 'bucketlist'): ?>
                <?php
                $bucketData = json_decode(@file_get_contents(__DIR__ . '/data/bucket_list.json') ?: '[]', true);
                $bucketData = array_reverse($bucketData); // Show newest first
                ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0;">
                        <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">Bucket List Requests</h2>
                        <p style="color:#64748b; margin:0; font-size:15px;">Review customized travel plans submitted by users.</p>
                    </div>
                    
                    <?php if(empty($bucketData)): ?>
                        <div style="text-align:center; padding:50px 0; color:#94a3b8;">
                            <div style="font-size:48px; margin-bottom:15px;">🧳</div>
                            <h3 style="margin:0 0 10px 0; color:#475569;">No Requests Yet</h3>
                            <p style="margin:0;">Bucket list requests will appear here once submitted.</p>
                        </div>
                    <?php else: ?>
                        <div style="overflow-x:auto;">
                            <table style="width:100%; border-collapse:collapse; min-width:800px;">
                                <thead>
                                    <tr style="border-bottom:2px solid #e2e8f0;">
                                        <th style="text-align:left; padding:15px; color:#475569; font-weight:700; font-size:14px; text-transform:uppercase;">Date</th>
                                        <th style="text-align:left; padding:15px; color:#475569; font-weight:700; font-size:14px; text-transform:uppercase;">User Info</th>
                                        <th style="text-align:left; padding:15px; color:#475569; font-weight:700; font-size:14px; text-transform:uppercase;">Destinations & Dates</th>
                                        <th style="text-align:left; padding:15px; color:#475569; font-weight:700; font-size:14px; text-transform:uppercase;">Preferences</th>
                                        <th style="text-align:left; padding:15px; color:#475569; font-weight:700; font-size:14px; text-transform:uppercase;">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <?php foreach($bucketData as $req): ?>
                                    <tr style="border-bottom:1px solid #f1f5f9;">
                                        <td style="padding:15px; color:#64748b; font-size:14px; vertical-align:top;">
                                            <?php echo date('M d, Y', strtotime($req['submitted_at'])); ?>
                                        </td>
                                        <td style="padding:15px; vertical-align:top;">
                                            <div style="font-weight:700; color:#0A192F; font-size:15px;"><?php echo htmlspecialchars($req['name'] ?? 'Unknown'); ?></div>
                                            <div style="color:#64748b; font-size:13px; margin-top:4px;"><a href="mailto:<?php echo htmlspecialchars($req['email'] ?? ''); ?>" style="color:#0ea5e9; text-decoration:none;"><?php echo htmlspecialchars($req['email'] ?? ''); ?></a></div>
                                            <div style="color:#64748b; font-size:13px; margin-top:2px;">📞 <?php echo htmlspecialchars($req['mobile'] ?? ''); ?></div>
                                        </td>
                                        <td style="padding:15px; vertical-align:top; max-width:250px;">
                                            <div style="font-weight:600; color:#0A192F; font-size:14px; margin-bottom:5px;"><?php echo htmlspecialchars($req['destinations'] ?? ''); ?></div>
                                            <?php if(!empty($req['dates'])): ?>
                                                <div style="background:#f0f9ff; color:#0369a1; padding:4px 8px; border-radius:4px; font-size:12px; display:inline-block; font-weight:600;">🗓️ <?php echo htmlspecialchars($req['dates']); ?></div>
                                            <?php endif; ?>
                                        </td>
                                        <td style="padding:15px; vertical-align:top; color:#475569; font-size:14px; max-width:250px;">
                                            <?php echo nl2br(htmlspecialchars($req['preferences'] ?? '-')); ?>
                                        </td>
                                        <td style="padding:15px; vertical-align:top;">
                                            <form method="POST" action="?view=bucketlist" style="display:flex; align-items:center; gap:8px;">
                                                <input type="hidden" name="update_bucket_status" value="1">
                                                <input type="hidden" name="req_id" value="<?php echo htmlspecialchars($req['id'] ?? ''); ?>">
                                                <select name="status" style="padding:6px; border-radius:6px; border:1px solid #cbd5e1; font-family:'Inter',sans-serif; font-size:13px; font-weight:600; outline:none;">
                                                    <option value="Pending" <?php echo ($req['status'] ?? 'Pending') === 'Pending' ? 'selected' : ''; ?>>Pending</option>
                                                    <option value="Accepted" <?php echo ($req['status'] ?? '') === 'Accepted' ? 'selected' : ''; ?>>Accepted</option>
                                                    <option value="Rejected" <?php echo ($req['status'] ?? '') === 'Rejected' ? 'selected' : ''; ?>>Rejected</option>
                                                </select>
                                                <button type="submit" style="background:#0284c7; color:#fff; border:none; padding:6px 10px; border-radius:6px; font-size:12px; font-weight:700; cursor:pointer;">Update</button>
                                            </form>
                                            <?php if (($req['status'] ?? '') === 'Accepted'): ?>
                                                <div style="font-size:11px; color:#166534; margin-top:6px; font-weight:600;">Contact user directly.</div>
                                            <?php endif; ?>
                                        </td>
                                    </tr>
                                    <?php endforeach; ?>
                                </tbody>
                            </table>
                        </div>
                    <?php endif; ?>
                </div>

            <?php elseif ($current_view === 'publish'): ?>
            <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0;">
                    <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">Compose New Article</h2>
                </div>
                <?php if ($success_msg): ?>
                    <div style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; padding:18px 24px; border-radius:10px; margin-bottom:25px; font-weight:600; display:flex; align-items:center; gap:12px;"><span style="font-size:20px;">✅</span> <?php echo $success_msg; ?></div>
                <?php endif; ?>
                <?php if ($error_msg): ?>
                    <div style="background:#fef2f2; color:#b91c1c; border:1px solid #fecaca; padding:18px 24px; border-radius:10px; margin-bottom:25px; font-weight:600; display:flex; align-items:center; gap:12px;"><span style="font-size:20px;">⚠️</span> <?php echo $error_msg; ?></div>
                <?php endif; ?>

                <style>
                    .admin-input { width: 100%; padding: 14px 18px; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 15px; transition: all 0.2s; background: #f8fafc; font-family: inherit; }
                    .admin-input:focus { outline: none; border-color: #0ea5e9; background: white; box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.15); }
                    .admin-label { display: block; font-weight: 600; color: #334155; margin-bottom: 10px; font-size: 14px; }
                    .admin-row { display: flex; gap: 25px; margin-bottom: 25px; flex-wrap: wrap; }
                    .admin-col { flex: 1; min-width: 250px; }
                </style>

                <form method="POST" action="admin.php" enctype="multipart/form-data">
                    <div class="admin-row">
                        <div class="admin-col" style="flex:2;">
                            <label class="admin-label">Post Title <span style="color:#ef4444;">*</span></label>
                            <input type="text" name="title" class="admin-input" required placeholder="Enter a compelling headline...">
                        </div>
                        <div class="admin-col" style="flex:1;">
                            <label class="admin-label">Author Name</label>
                            <input type="text" name="author" class="admin-input" value="Raj">
                        </div>
                    </div>

                    <div class="admin-row">
                        <div class="admin-col">
                            <label class="admin-label">Category</label>
                            <select name="type" class="admin-input" style="appearance:none; cursor:pointer;">
                                <option value="article">Article 📄</option>
                                <option value="guide">Destination Guide 🗺️</option>
                                <option value="itinerary">Travel Itinerary 🗓️</option>
                                <option value="story">Personal Story 🎒</option>
                            </select>
                        </div>
                        <div class="admin-col">
                            <label class="admin-label">Destination Tag</label>
                            <input type="text" name="destination" class="admin-input" placeholder="e.g. Bali, Indonesia">
                        </div>
                    </div>

                    <div class="admin-row">
                        <div class="admin-col">
                            <label class="admin-label">Upload Cover Image</label>
                            <input type="file" name="image" accept="image/*" class="admin-input" style="padding:11px 15px;">
                        </div>
                        <div class="admin-col">
                            <label class="admin-label">Or paste Image URL</label>
                            <input type="url" name="image_url" class="admin-input" placeholder="https://...">
                        </div>
                    </div>

                    <div style="margin-bottom:25px;">
                        <label class="admin-label">Short Excerpt Summary</label>
                        <textarea name="excerpt" class="admin-input" rows="2" placeholder="A short 1-2 sentence hook for the blog card preview..."></textarea>
                    </div>

                    <div style="margin-bottom:30px;">
                        <label class="admin-label">Full Article Content <span style="color:#ef4444;">*</span></label>
                        <textarea name="content" class="admin-input" required rows="12" placeholder="Write your full story here... Use standard HTML tags for bolding or headers if needed."></textarea>
                    </div>

                    <div style="display:flex; justify-content:flex-end;">
                         <button type="submit" name="publish_post" style="background:linear-gradient(135deg, #00BCD4, #0ea5e9); color:white; padding:16px 36px; border:none; border-radius:10px; font-size:16px; font-weight:700; cursor:pointer; box-shadow:0 8px 16px rgba(14, 165, 233, 0.2); transition:transform 0.2s, box-shadow 0.2s;" onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 12px 20px rgba(14, 165, 233, 0.3)';" onmouseout="this.style.transform='none'; this.style.boxShadow='0 8px 16px rgba(14, 165, 233, 0.2)';">
                            🚀 Publish Automatically
                        </button>
                    </div>
                </form>
            </div>
            <?php elseif ($current_view === 'hospitals'): ?>
                <?php
                // Handle hospital status update + auto-generate Partnership ID on approval
                if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_hospital_status'])) {
                    $hid = (int)$_POST['hospital_id'];
                    $newStatus = $_POST['hospital_status'];
                    $allowed = ['pending','approved','rejected','suspended'];
                    if (in_array($newStatus, $allowed)) {
                        $stmt = $db->prepare("UPDATE hospitals SET status = ? WHERE id = ?");
                        $stmt->execute([$newStatus, $hid]);

                        // Auto-generate Partnership ID on first approval
                        if ($newStatus === 'approved') {
                            $checkId = $db->prepare("SELECT partner_id, partner_type FROM hospitals WHERE id = ?");
                            $checkId->execute([$hid]);
                            $row = $checkId->fetch();
                            if (empty($row['partner_id'])) {
                                $ptype = $row['partner_type'] ?: 'HOSP';
                                $newPid = generatePartnershipId($db, $ptype);
                                $db->prepare("UPDATE hospitals SET partner_id = ?, approved_at = NOW() WHERE id = ?")->execute([$newPid, $hid]);
                                $success_msg = 'Hospital approved! Partnership ID generated: <strong>' . $newPid . '</strong>';
                            } else {
                                $success_msg = 'Hospital status updated to approved!';
                            }
                        } else {
                            $success_msg = 'Hospital status updated to ' . htmlspecialchars($newStatus) . '!';
                        }
                    }
                }
                // Handle plan change
                if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_hospital_plan'])) {
                    $hid = (int)$_POST['hospital_id'];
                    $newPlan = $_POST['hospital_plan'];
                    if (in_array($newPlan, ['free','premium','featured'])) {
                        $db->prepare("UPDATE hospitals SET listing_plan = ? WHERE id = ?")->execute([$newPlan, $hid]);
                        $success_msg = 'Hospital plan updated to ' . ucfirst($newPlan) . '!';
                    }
                }

                // Search filter
                $searchPid = trim($_GET['search_pid'] ?? '');
                if ($searchPid) {
                    $stmt = $db->prepare("SELECT * FROM hospitals WHERE slug != 'bhuraro-general-pool' AND (partner_id LIKE ? OR name LIKE ?) ORDER BY id DESC");
                    $stmt->execute(["%$searchPid%", "%$searchPid%"]);
                    $allHospitals = $stmt->fetchAll();
                } else {
                    $allHospitals = $db->query("SELECT * FROM hospitals WHERE slug != 'bhuraro-general-pool' ORDER BY FIELD(status,'pending','approved','rejected','suspended'), id DESC")->fetchAll();
                }
                ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:16px;">
                        <div>
                            <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">🏥 Manage Hospitals</h2>
                            <p style="color:#64748b; margin:0; font-size:15px;">Review, approve (auto-generates Partnership ID), manage plans.</p>
                        </div>
                        <form method="GET" style="display:flex; gap:8px;">
                            <input type="hidden" name="view" value="hospitals">
                            <input type="text" name="search_pid" value="<?php echo htmlspecialchars($searchPid); ?>" placeholder="Search by Partner ID or name..." style="padding:8px 14px; border:1px solid #cbd5e1; border-radius:8px; font-size:13px; width:240px;">
                            <button type="submit" style="background:#0284c7; color:#fff; border:none; padding:8px 14px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">🔍 Search</button>
                            <?php if ($searchPid): ?><a href="?view=hospitals" style="padding:8px 14px; color:#64748b; text-decoration:none; font-size:13px;">Clear</a><?php endif; ?>
                        </form>
                    </div>
                    <?php if($success_msg): ?>
                        <div style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; padding:18px 24px; border-radius:10px; margin-bottom:25px; font-weight:600;">✅ <?php echo $success_msg; ?></div>
                    <?php endif; ?>
                    <?php if(empty($allHospitals)): ?>
                        <div style="text-align:center; padding:50px; color:#94a3b8;"><div style="font-size:48px; margin-bottom:15px;">🏥</div><p>No hospitals found.</p></div>
                    <?php else: ?>
                    <div style="overflow-x:auto;">
                        <table style="width:100%; border-collapse:collapse; min-width:1100px;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0;">
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Partner ID</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Hospital</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">City</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Email</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Plan</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($allHospitals as $h): ?>
                                <tr style="border-bottom:1px solid #f1f5f9;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
                                    <td style="padding:12px; font-family:monospace; font-weight:700; font-size:13px; color:<?php echo $h['partner_id'] ? '#0A192F' : '#94a3b8'; ?>;">
                                        <?php
                                        $ptypes = getPartnerTypes();
                                        $ptIcon = $ptypes[$h['partner_type'] ?? 'HOSP']['icon'] ?? '🏥';
                                        echo $h['partner_id'] ? $ptIcon . ' ' . htmlspecialchars($h['partner_id']) : '—';
                                        ?>
                                    </td>
                                    <td style="padding:12px; font-weight:600; color:#0A192F; font-size:13px;"><?php echo htmlspecialchars($h['name']); ?></td>
                                    <td style="padding:12px; color:#64748b; font-size:13px;"><?php echo htmlspecialchars($h['city']); ?></td>
                                    <td style="padding:12px; font-size:12px;"><a href="mailto:<?php echo htmlspecialchars($h['email']); ?>" style="color:#0ea5e9; text-decoration:none;"><?php echo htmlspecialchars($h['email']); ?></a></td>
                                    <td style="padding:12px;">
                                        <form method="POST" style="display:flex; gap:4px; align-items:center;">
                                            <input type="hidden" name="update_hospital_plan" value="1">
                                            <input type="hidden" name="hospital_id" value="<?php echo $h['id']; ?>">
                                            <select name="hospital_plan" style="padding:4px 6px; border-radius:5px; border:1px solid #cbd5e1; font-size:11px; font-weight:600;">
                                                <?php foreach(['free','premium','featured'] as $pl): ?>
                                                <option value="<?php echo $pl; ?>" <?php echo $h['listing_plan'] === $pl ? 'selected' : ''; ?>><?php echo ucfirst($pl); ?></option>
                                                <?php endforeach; ?>
                                            </select>
                                            <button type="submit" style="background:#8B5CF6; color:#fff; border:none; padding:4px 8px; border-radius:5px; font-size:10px; font-weight:700; cursor:pointer;">Set</button>
                                        </form>
                                    </td>
                                    <td style="padding:12px;">
                                        <form method="POST" style="display:flex; gap:4px; align-items:center;">
                                            <input type="hidden" name="update_hospital_status" value="1">
                                            <input type="hidden" name="hospital_id" value="<?php echo $h['id']; ?>">
                                            <select name="hospital_status" style="padding:4px 6px; border-radius:5px; border:1px solid #cbd5e1; font-size:11px; font-weight:600;">
                                                <?php foreach(['pending','approved','rejected','suspended'] as $st): ?>
                                                <option value="<?php echo $st; ?>" <?php echo $h['status'] === $st ? 'selected' : ''; ?>><?php echo ucfirst($st); ?></option>
                                                <?php endforeach; ?>
                                            </select>
                                            <button type="submit" style="background:#0284c7; color:#fff; border:none; padding:4px 8px; border-radius:5px; font-size:10px; font-weight:700; cursor:pointer;">Save</button>
                                        </form>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                    <?php endif; ?>
                </div>

            <?php elseif ($current_view === 'medical-leads'): ?>
                <?php
                // Handle lead status update
                if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['update_lead_status'])) {
                    $lid = (int)$_POST['lead_id'];
                    $ls = $_POST['lead_status'];
                    $ln = trim($_POST['admin_notes'] ?? '');
                    $allowed = ['new','contacted','converted','closed'];
                    if (in_array($ls, $allowed)) {
                        $stmt = $db->prepare("UPDATE medical_inquiries SET status = ?, admin_notes = ? WHERE id = ?");
                        $stmt->execute([$ls, $ln, $lid]);
                        $success_msg = 'Lead #' . $lid . ' updated!';
                    }
                }
                $leads = $db->query("SELECT mi.*, h.name as hospital_name FROM medical_inquiries mi LEFT JOIN hospitals h ON mi.hospital_id = h.id ORDER BY mi.id DESC LIMIT 100")->fetchAll();
                ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0;">
                        <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">📩 Medical Inquiries / Leads</h2>
                        <p style="color:#64748b; margin:0; font-size:15px;">Track and manage patient inquiries from the medical tourism section.</p>
                    </div>
                    <?php if($success_msg): ?>
                        <div style="background:#f0fdf4; color:#15803d; border:1px solid #bbf7d0; padding:18px 24px; border-radius:10px; margin-bottom:25px; font-weight:600;">✅ <?php echo $success_msg; ?></div>
                    <?php endif; ?>
                    <?php if(empty($leads)): ?>
                        <div style="text-align:center; padding:50px; color:#94a3b8;"><div style="font-size:48px; margin-bottom:15px;">📩</div><p>No medical inquiries yet.</p></div>
                    <?php else: ?>
                    <div style="overflow-x:auto;">
                        <table style="width:100%; border-collapse:collapse; min-width:1000px;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0;">
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Patient</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Country</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Treatment</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Hospital</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Budget</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Date</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach($leads as $l): ?>
                                <tr style="border-bottom:1px solid #f1f5f9;">
                                    <td style="padding:12px; vertical-align:top;">
                                        <div style="font-weight:700; color:#0A192F; font-size:14px;"><?php echo htmlspecialchars($l['patient_name']); ?></div>
                                        <div style="font-size:12px; color:#64748b; margin-top:2px;"><a href="mailto:<?php echo htmlspecialchars($l['patient_email']); ?>" style="color:#0ea5e9; text-decoration:none;"><?php echo htmlspecialchars($l['patient_email']); ?></a></div>
                                        <?php if($l['patient_whatsapp']): ?><div style="font-size:12px; color:#64748b;">📱 <?php echo htmlspecialchars($l['patient_whatsapp']); ?></div><?php endif; ?>
                                    </td>
                                    <td style="padding:12px; color:#475569; font-size:13px; vertical-align:top;"><?php echo htmlspecialchars($l['patient_country']); ?></td>
                                    <td style="padding:12px; color:#475569; font-size:13px; font-weight:600; vertical-align:top;"><?php echo htmlspecialchars($l['treatment_slug']); ?></td>
                                    <td style="padding:12px; color:#475569; font-size:13px; vertical-align:top;"><?php echo htmlspecialchars($l['hospital_name'] ?? 'Unassigned'); ?></td>
                                    <td style="padding:12px; color:#475569; font-size:13px; vertical-align:top;"><?php echo htmlspecialchars($l['budget_range'] ?: '-'); ?></td>
                                    <td style="padding:12px; color:#64748b; font-size:12px; vertical-align:top;"><?php echo date('M d, Y', strtotime($l['created_at'])); ?></td>
                                    <td style="padding:12px; vertical-align:top;">
                                        <form method="POST" style="display:flex; flex-direction:column; gap:4px;">
                                            <input type="hidden" name="update_lead_status" value="1">
                                            <input type="hidden" name="lead_id" value="<?php echo $l['id']; ?>">
                                            <select name="lead_status" style="padding:4px 6px; border-radius:4px; border:1px solid #cbd5e1; font-size:11px; font-weight:600;">
                                                <?php foreach(['new','contacted','converted','closed'] as $ls): ?>
                                                <option value="<?php echo $ls; ?>" <?php echo $l['status'] === $ls ? 'selected' : ''; ?>><?php echo ucfirst($ls); ?></option>
                                                <?php endforeach; ?>
                                            </select>
                                            <input type="text" name="admin_notes" value="<?php echo htmlspecialchars($l['admin_notes'] ?? ''); ?>" placeholder="Notes..." style="padding:4px 6px; border-radius:4px; border:1px solid #cbd5e1; font-size:11px;">
                                            <button type="submit" style="background:#0284c7; color:#fff; border:none; padding:4px 8px; border-radius:4px; font-size:10px; font-weight:700; cursor:pointer;">Update</button>
                                        </form>
                                    </td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                    <?php endif; ?>
                </div>

            <?php elseif ($current_view === 'partnerships'): ?>
                <?php
                $partnerTypes = getPartnerTypes();
                // Fetch all partners with IDs
                $allPartners = $db->query("SELECT * FROM hospitals WHERE partner_id IS NOT NULL AND partner_id != '' ORDER BY approved_at DESC")->fetchAll();
                $pendingPartners = $db->query("SELECT COUNT(*) FROM hospitals WHERE status='pending'")->fetchColumn();
                $totalPartners = count($allPartners);

                // Group by type
                $groupedPartners = [];
                foreach ($allPartners as $p) {
                    $type = $p['partner_type'] ?? 'HOSP';
                    $groupedPartners[$type][] = $p;
                }
                ?>
                <div style="background:white; padding:40px; border-radius:16px; box-shadow:0 12px 24px rgba(10, 25, 47, 0.04); border: 1px solid #f1f5f9;">
                    <div style="margin-bottom:30px; padding-bottom:20px; border-bottom:1px solid #e2e8f0;">
                        <h2 style="color:#0A192F; font-size:26px; font-weight:800; margin:0 0 8px 0;">🤝 Partnership IDs</h2>
                        <p style="color:#64748b; margin:0; font-size:15px;">All issued Partnership IDs across all verticals. <strong><?php echo $totalPartners; ?></strong> active · <strong><?php echo $pendingPartners; ?></strong> pending approval.</p>
                    </div>

                    <!-- Summary Cards -->
                    <div style="display:flex; flex-wrap:wrap; gap:12px; margin-bottom:28px;">
                        <?php foreach ($partnerTypes as $code => $info):
                            $count = count($groupedPartners[$code] ?? []);
                            if ($count === 0) continue;
                        ?>
                        <div style="background:<?php echo $info['color']; ?>10; padding:14px 20px; border-radius:12px; border:1px solid <?php echo $info['color']; ?>30; min-width:130px;">
                            <div style="font-size:24px; margin-bottom:4px;"><?php echo $info['icon']; ?></div>
                            <div style="font-size:22px; font-weight:800; color:#0A192F;"><?php echo $count; ?></div>
                            <div style="font-size:12px; color:#64748B; font-weight:600;"><?php echo $info['label']; ?></div>
                        </div>
                        <?php endforeach; ?>
                    </div>

                    <?php if (empty($allPartners)): ?>
                    <div style="text-align:center; padding:50px; color:#94a3b8;">
                        <div style="font-size:48px; margin-bottom:15px;">🤝</div>
                        <p>No Partnership IDs issued yet. Approve a registration from the <a href="?view=hospitals" style="color:#0284C7;">Hospitals</a> tab to auto-generate one.</p>
                    </div>
                    <?php else: ?>
                    <div style="overflow-x:auto;">
                        <table style="width:100%; border-collapse:collapse; min-width:900px;">
                            <thead>
                                <tr style="background:#f8fafc; border-bottom:2px solid #e2e8f0;">
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Partnership ID</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Type</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Partner Name</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">City</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Plan</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Approved</th>
                                    <th style="padding:12px; color:#475569; font-weight:700; font-size:12px; text-align:left;">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                <?php foreach ($allPartners as $p):
                                    $pt = $partnerTypes[$p['partner_type'] ?? 'HOSP'] ?? $partnerTypes['HOSP'];
                                    $planInfo = getPlanDetails($p['listing_plan']);
                                ?>
                                <tr style="border-bottom:1px solid #f1f5f9;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
                                    <td style="padding:12px; font-family:monospace; font-weight:700; font-size:14px; color:#0A192F;"><?php echo htmlspecialchars($p['partner_id']); ?></td>
                                    <td style="padding:12px;"><span style="background:<?php echo $pt['color']; ?>15; color:<?php echo $pt['color']; ?>; padding:4px 10px; border-radius:20px; font-size:11px; font-weight:700;"><?php echo $pt['icon'] . ' ' . $pt['label']; ?></span></td>
                                    <td style="padding:12px; font-weight:600; color:#0A192F; font-size:13px;"><?php echo htmlspecialchars($p['name']); ?></td>
                                    <td style="padding:12px; color:#64748b; font-size:13px;"><?php echo htmlspecialchars($p['city']); ?></td>
                                    <td style="padding:12px;"><span style="font-size:12px; font-weight:600;"><?php echo $planInfo['badge'] . ' ' . $planInfo['name']; ?></span></td>
                                    <td style="padding:12px; color:#64748b; font-size:12px;"><?php echo $p['approved_at'] ? date('M d, Y', strtotime($p['approved_at'])) : '-'; ?></td>
                                    <td style="padding:12px;"><span style="font-size:11px; font-weight:700; padding:4px 10px; border-radius:20px; background:<?php echo $p['status']==='approved' ? '#D1FAE5' : '#FEF3C7'; ?>; color:<?php echo $p['status']==='approved' ? '#065F46' : '#92400E'; ?>;"><?php echo ucfirst($p['status']); ?></span></td>
                                </tr>
                                <?php endforeach; ?>
                            </tbody>
                        </table>
                    </div>
                    <?php endif; ?>
                </div>

            <?php endif; ?>
        </div>
    </div>
</main>
<?php require_once __DIR__ . '/includes/footer.php'; ?>
