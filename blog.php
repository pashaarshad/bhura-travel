<?php
$pageTitle = "Travel Blog & Guides — Bhuraro";
$metaDescription = "Read Bhuraro's travel blog with destination guides, travel stories and booking tips to find cheap flights, hotel deals and tour packages.";
$metaKeywords = "travel blog, travel guides, travel stories, travel agency, online travel booking, cheap flights, hotel deals, holiday packages, adventure tours";

$blogFile = __DIR__ . '/data/blog_posts.json';
$posts = [];

if (file_exists($blogFile)) {
    $json = file_get_contents($blogFile);
    $decoded = json_decode($json, true);
    if (is_array($decoded)) {
        $posts = $decoded;
    }
}

// Basic safeguard fallback
if (!$posts) {
    $posts = [
        [
            'slug' => 'welcome-to-bhuraro-travel-blog',
            'title' => 'Welcome to the Bhuraro Travel Blog',
            'type' => 'guide',
            'destination' => 'Global',
            'excerpt' => 'Tips on using Bhuraro to compare cheap flights, hotel deals and tour packages around the world.',
            'content' => 'Use Bhuraro as your online travel booking starting point. Compare flights, hotels, tours and car rental on one screen and then click through to our partners to complete your booking.',
            'image' => 'assets/images/generated/blog-default.jpg',
            'published_at' => date('Y-m-d'),
            'keywords' => ['travel blog', 'online travel booking']
        ]
    ];
}

// Determine if this is an article view
$activePost = null;
if (isset($_GET['slug'])) {
    $slug = preg_replace('/[^a-z0-9\-]/i', '', $_GET['slug']);
    foreach ($posts as $post) {
        if (!empty($post['slug']) && $post['slug'] === $slug) {
            $activePost = $post;
            break;
        }
    }

    if ($activePost) {
        $pageTitle = htmlspecialchars($activePost['title'] . ' — Bhuraro Travel Blog', ENT_QUOTES, 'UTF-8');
        $metaDescription = substr($activePost['excerpt'] ?? $metaDescription, 0, 200);
        if (!empty($activePost['keywords']) && is_array($activePost['keywords'])) {
            $metaKeywords = implode(', ', $activePost['keywords']);
        }
    }
}

include 'includes/header.php';
?>

<section class="kayak-hero" style="padding: 72px 0 32px; background:#020b1c; color:#fff;">
    <div class="container kayak-container">
        <div class="kayak-search-col">
            <h1 class="kayak-headline">Bhuraro Travel Blog: Guides, Stories & Deals</h1>
            <p style="margin-top:12px; max-width:560px; color:#d0e7ff;">
                Discover SEO-friendly travel guides, destination ideas and real travel stories. Use our
                online travel booking tools to turn inspiration into action with cheap flights, hotel
                deals, tour packages and car rental in one place.
            </p>
        </div>
    </div>
</section>

<div class="container" style="padding: 48px 0 72px;">
<?php if ($activePost): ?>
    <article class="blog-article" itemscope itemtype="https://schema.org/BlogPosting" style="max-width:780px;margin:0 auto;">
        <header>
            <p style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#0b84ff;margin-bottom:8px;">
                Travel <?php echo htmlspecialchars($activePost['type'] ?? 'guide', ENT_QUOTES, 'UTF-8'); ?>
            </p>
            <h2 itemprop="headline" style="font-size:32px;font-weight:800;color:#111;margin-bottom:8px;">
                <?php echo htmlspecialchars($activePost['title'], ENT_QUOTES, 'UTF-8'); ?>
            </h2>
            <p style="color:#666;font-size:14px;margin-bottom:16px;">
                <span itemprop="datePublished" content="<?php echo htmlspecialchars($activePost['published_at'] ?? date('Y-m-d'), ENT_QUOTES, 'UTF-8'); ?>">
                    <?php echo date('F j, Y', strtotime($activePost['published_at'] ?? date('Y-m-d'))); ?>
                </span>
                <?php if (!empty($activePost['destination'])): ?>
                    · <span itemprop="about"><?php echo htmlspecialchars($activePost['destination'], ENT_QUOTES, 'UTF-8'); ?></span>
                <?php endif; ?>
            </p>
            <?php if (!empty($activePost['image'])): ?>
                <div style="margin-bottom:24px;border-radius:16px;overflow:hidden;box-shadow:0 16px 40px rgba(15,23,42,.35);">
                    <img src="<?php echo htmlspecialchars($activePost['image'], ENT_QUOTES, 'UTF-8'); ?>" alt="<?php echo htmlspecialchars($activePost['title'], ENT_QUOTES, 'UTF-8'); ?>" style="width:100%;display:block;object-fit:cover;">
                </div>
            <?php endif; ?>
        </header>
        <div class="blog-article-body" itemprop="articleBody" style="font-size:16px;line-height:1.8;color:#333;">
            <?php echo nl2br(htmlspecialchars($activePost['content'], ENT_QUOTES, 'UTF-8')); ?>
        </div>
        <footer style="margin-top:32px;font-size:14px;color:#777;">
            <p>
                Ready to book this trip? Use Bhuraro to compare
                cheap flights, hotel deals, holiday packages and car rental for
                <strong><?php echo htmlspecialchars($activePost['destination'] ?: 'your next destination', ENT_QUOTES, 'UTF-8'); ?></strong>.
            </p>
            <p style="margin-top:8px;"><a href="blog.php" style="color:#0b84ff;">← Back to all travel blog articles</a></p>
        </footer>
    </article>
<?php else: ?>
    <div class="blog-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:24px;">
        <?php foreach ($posts as $post): ?>
            <article class="blog-card" itemscope itemtype="https://schema.org/BlogPosting" style="border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;background:#fff;display:flex;flex-direction:column;">
                <?php if (!empty($post['image'])): ?>
                    <div style="height:180px;overflow:hidden;">
                        <img src="<?php echo htmlspecialchars($post['image'], ENT_QUOTES, 'UTF-8'); ?>" alt="<?php echo htmlspecialchars($post['title'], ENT_QUOTES, 'UTF-8'); ?>" style="width:100%;height:100%;object-fit:cover;">
                    </div>
                <?php endif; ?>
                <div style="padding:18px 18px 20px;flex:1;display:flex;flex-direction:column;">
                    <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#0b84ff;margin-bottom:6px;">
                        <?php echo htmlspecialchars(ucfirst($post['type'] ?? 'guide'), ENT_QUOTES, 'UTF-8'); ?> · <?php echo htmlspecialchars($post['destination'] ?? 'Global', ENT_QUOTES, 'UTF-8'); ?>
                    </p>
                    <h2 itemprop="headline" style="font-size:18px;font-weight:700;color:#111;margin-bottom:8px;">
                        <?php echo htmlspecialchars($post['title'], ENT_QUOTES, 'UTF-8'); ?>
                    </h2>
                    <p style="font-size:14px;color:#4b5563;margin-bottom:12px;flex:1;">
                        <?php echo htmlspecialchars($post['excerpt'], ENT_QUOTES, 'UTF-8'); ?>
                    </p>
                    <p style="font-size:13px;color:#9ca3af;margin-bottom:12px;">
                        <?php echo date('F j, Y', strtotime($post['published_at'] ?? date('Y-m-d'))); ?>
                    </p>
                    <a href="blog.php?slug=<?php echo urlencode($post['slug']); ?>" class="btn-primary" style="align-self:flex-start;padding:8px 14px;border-radius:999px;background:#0b84ff;color:#fff;font-size:14px;font-weight:600;text-decoration:none;">
                        Read travel guide
                    </a>
                </div>
            </article>
        <?php endforeach; ?>
    </div>
<?php endif; ?>
</div>

<?php include 'includes/footer.php'; ?>
