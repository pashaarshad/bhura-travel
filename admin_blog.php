<?php
$pageTitle = 'Blog Admin Panel - Bhuraro';
$metaRobots = 'noindex,nofollow';
require_once __DIR__ . '/includes/header.php';

// Initialize Database Connection and Table securely
$db = getDbConnection();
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

$success_msg = '';
$error_msg = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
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
    
    // Handle Image Upload
    $image_path = '';
    if (isset($_FILES['image']) && $_FILES['image']['error'] === UPLOAD_ERR_OK) {
        $upload_dir = __DIR__ . '/assets/images/blog/';
        if (!is_dir($upload_dir)) mkdir($upload_dir, 0777, true);
        
        $filename = time() . '_' . basename($_FILES['image']['name']);
        $target_file = $upload_dir . $filename;
        
        if (move_uploaded_file($_FILES['image']['tmp_name'], $target_file)) {
            $image_path = 'assets/images/blog/' . $filename;
        }
    }
    // Fallback to URL if provided
    if (!$image_path && !empty($_POST['image_url'])) {
        $image_path = trim($_POST['image_url']);
    }

    if (empty($title) || empty($content)) {
        $error_msg = 'Title and Content are required fields.';
    } else {
        try {
            $stmt = $db->prepare("INSERT INTO blogs (slug, title, type, destination, author, read_time, excerpt, content, image, keywords, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
            $stmt->execute([$slug, $title, $type, $destination, $author, $read_time, $excerpt, $content, $image_path, $keywords, $published_at]);
            $success_msg = 'Blog post successfully created!';
        } catch (PDOException $e) {
            $error_msg = 'Database error: ' . $e->getMessage();
        }
    }
}
?>

<main class="main-content" style="background:#f4f7f6; padding: 40px 20px; min-height: 80vh;">
    <div class="container" style="max-width: 800px; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
        
        <h1 style="color: #0A192F; font-size: 28px; font-weight: 700; margin-bottom: 24px; border-bottom: 2px solid #00BCD4; padding-bottom: 12px;">Publish New Blog Post</h1>
        
        <?php if($success_msg): ?>
            <div style="background: #e6f7e4; color: #2e7d32; padding: 16px; border-radius: 8px; margin-bottom: 20px; font-weight: 600;">
                ✓ <?php echo $success_msg; ?>
            </div>
        <?php endif; ?>

        <?php if($error_msg): ?>
            <div style="background: #ffebee; color: #c62828; padding: 16px; border-radius: 8px; margin-bottom: 20px; font-weight: 600;">
                ✗ <?php echo $error_msg; ?>
            </div>
        <?php endif; ?>

        <form method="POST" action="admin_blog.php" enctype="multipart/form-data" style="display: flex; flex-direction: column; gap: 20px;">
            
            <div style="display:flex; gap: 20px; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 250px;">
                    <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Post Title *</label>
                    <input type="text" name="title" required style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
                </div>
                <div style="flex: 0.5; min-width: 200px;">
                    <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Author Name</label>
                    <input type="text" name="author" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
                </div>
            </div>

            <div style="display:flex; gap: 20px; flex-wrap: wrap;">
                <div style="flex: 1; min-width: 200px;">
                    <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Category / Type</label>
                    <select name="type" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px; background: white;">
                        <option value="article">Article</option>
                        <option value="guide">Guide</option>
                        <option value="itinerary">Itinerary</option>
                        <option value="story">Travel Story</option>
                    </select>
                </div>
                <div style="flex: 1; min-width: 200px;">
                    <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Destination Tag</label>
                    <input type="text" name="destination" placeholder="e.g. Thailand, Europe..." style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
                </div>
            </div>

            <div style="display:flex; gap: 20px; flex-wrap: wrap;">
                <div style="flex: 1;">
                    <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Upload Cover Image</label>
                    <input type="file" name="image" accept="image/*" style="width: 100%; padding: 9px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; background: #f8fafc;">
                </div>
                <div style="flex: 1;">
                    <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Or Image URL</label>
                    <input type="url" name="image_url" placeholder="https://" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
                </div>
            </div>

            <div>
                <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">SEO Keywords (comma separated)</label>
                <input type="text" name="keywords" placeholder="cheap flights, hotel deals, etc." style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px;">
            </div>

            <div>
                <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Short Excerpt (shows on cards)</label>
                <textarea name="excerpt" rows="2" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px; resize: vertical;"></textarea>
            </div>

            <div>
                <label style="display:block; font-weight:600; color:#4a5568; margin-bottom:8px;">Full Content Body *</label>
                <textarea name="content" required rows="10" style="width: 100%; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 15px; resize: vertical;"></textarea>
            </div>

            <button type="submit" style="background:#f44b2a; color:white; padding:16px 24px; border:none; border-radius:8px; font-size:16px; font-weight:700; cursor:pointer; margin-top:10px; transition: background 0.3s;">
                Publish Blog Post
            </button>
        </form>
    </div>
</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
