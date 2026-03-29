<?php
/**
 * blog.php — Bhuraro Travel Blog
 * SEO: travel blog, travel guides, travel stories, cheap flights, hotel deals,
 *      holiday packages, tour packages, adventure tours, budget travel tips,
 *      best destinations to visit, backpacking travel guide, solo travel tips,
 *      travel itinerary planner, Bali honeymoon packages, luxury tour packages
 */
$pageTitle = 'Travel Blog & Guides — Bhuraro';
$metaDescription = 'Explore expert travel guides, budget tips, and curated itineraries. Follow Bhuraro\'s travel blog to discover the world’s best destinations on a budget.';
$metaKeywords = 'travel blog, budget travel tips, travel guides, best destinations to visit, travel itinerary planner';

require_once __DIR__ . '/includes/config.php';

// Prepare Array for All Posts
$all_posts = [];

// 1. Fetch from the new XAMPP MySQL Database
try {
    $db = getDbConnection();
    // Ensure table exists just in case
    $db->exec("CREATE TABLE IF NOT EXISTS blogs ( id INT AUTO_INCREMENT PRIMARY KEY, slug VARCHAR(255) NOT NULL, title VARCHAR(255) NOT NULL, type VARCHAR(50) DEFAULT 'article', destination VARCHAR(100), author VARCHAR(100), read_time VARCHAR(50), excerpt TEXT, content LONGTEXT, image VARCHAR(255), keywords VARCHAR(255), published_at DATE NOT NULL ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;");
    
    $stmt = $db->query("SELECT * FROM blogs ORDER BY published_at DESC");
    $db_posts = $stmt->fetchAll();
    
    foreach($db_posts as $post) {
        $post['keywords'] = explode(',', $post['keywords']);
        $all_posts[] = $post;
    }
} catch (Exception $e) { /* Fail silently if DB not yet init or no entries */ }

// 2. Load Legacy JSON files (preserving existing content)
$jsonFiles = ['data/blog_posts.json', 'data/user_stories.json'];
foreach ($jsonFiles as $file) {
    if (file_exists($file)) {
        $json_data = json_decode(file_get_contents($file), true);
        if (is_array($json_data)) {
            $all_posts = array_merge($all_posts, $json_data);
        }
    }
}

// Ensure published_at exists fallback and Sort by Date Descending
usort($all_posts, function($a, $b) {
    $dateA = strtotime($a['published_at'] ?? '2026-01-01');
    $dateB = strtotime($b['published_at'] ?? '2026-01-01');
    return $dateB - $dateA;
});

// Pagination Setup
$page = isset($_GET['page']) && is_numeric($_GET['page']) ? (int)$_GET['page'] : 1;
$limit = 9; // Display 9 posts per page via a 3-column css grid
$total_posts = count($all_posts);
$total_pages = ceil($total_posts / $limit);
$offset = ($page - 1) * $limit;

// Slice the array for the current page
$posts = array_slice($all_posts, $offset, $limit);

// Fallback single post
if (!$posts) {
    $posts = [[
        'slug'         => 'welcome-to-bhuraro-travel-blog',
        'title'        => 'Welcome to the Bhuraro Travel Blog',
        'type'         => 'guide',
        'destination'  => 'Global',
        'author'       => 'Bhuraro Team',
        'read_time'    => '3 min read',
        'excerpt'      => 'Tips on using Bhuraro to compare cheap flights, hotel deals and tour packages around the world.',
        'content'      => 'Use Bhuraro as your online travel booking starting point. Compare flights, hotels, tours and car rental on one screen.',
        'image'        => 'assets/images/generated/blog-default.jpg',
        'published_at' => date('Y-m-d'),
        'keywords'     => ['travel blog', 'online travel booking'],
    ]];
}

// ── Determine if single-article view ──────────────────────────────────────────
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
        $pageTitle       = htmlspecialchars($activePost['title'] . ' — Bhuraro Travel Blog', ENT_QUOTES, 'UTF-8');
        $metaDescription = htmlspecialchars(substr($activePost['excerpt'] ?? $metaDescription, 0, 200), ENT_QUOTES, 'UTF-8');
        if (!empty($activePost['keywords']) && is_array($activePost['keywords'])) {
            $metaKeywords = implode(', ', $activePost['keywords']);
        }
    }
}

include 'includes/header.php';

// ── JSON-LD: WebPage / Article structured data ────────────────────────────────
if ($activePost):
    $ldAuthor    = htmlspecialchars($activePost['author'] ?? 'Bhuraro Travel', ENT_QUOTES, 'UTF-8');
    $ldDate      = htmlspecialchars($activePost['published_at'] ?? date('Y-m-d'), ENT_QUOTES, 'UTF-8');
    $ldHeadline  = htmlspecialchars($activePost['title'], ENT_QUOTES, 'UTF-8');
    $ldDesc      = htmlspecialchars($activePost['excerpt'] ?? '', ENT_QUOTES, 'UTF-8');
    $ldKeywords  = !empty($activePost['keywords']) ? implode(', ', $activePost['keywords']) : $metaKeywords;
    $ldImage     = !empty($activePost['image']) ? htmlspecialchars(rtrim(SITE_URL, '/') . '/' . $activePost['image'], ENT_QUOTES, 'UTF-8') : '';
    $ldUrl       = htmlspecialchars(rtrim(SITE_URL, '/') . '/blog.php?slug=' . urlencode($activePost['slug']), ENT_QUOTES, 'UTF-8');
?>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "<?php echo $ldHeadline; ?>",
  "description": "<?php echo $ldDesc; ?>",
  "keywords": "<?php echo htmlspecialchars($ldKeywords, ENT_QUOTES, 'UTF-8'); ?>",
  "author": {
    "@type": "Person",
    "name": "<?php echo $ldAuthor; ?>"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Bhuraro",
    "logo": {
      "@type": "ImageObject",
      "url": "<?php echo htmlspecialchars(rtrim(SITE_URL, '/') . '/assets/images/logo_with_png.png', ENT_QUOTES, 'UTF-8'); ?>"
    }
  },
  "datePublished": "<?php echo $ldDate; ?>",
  "dateModified": "<?php echo $ldDate; ?>",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "<?php echo $ldUrl; ?>"
  },
  "image": "<?php echo $ldImage; ?>",
  "url": "<?php echo $ldUrl; ?>"
}
</script>
<?php else: ?>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "Bhuraro Travel Blog",
  "description": "Expert travel guides, destination itineraries, adventure tours, budget travel tips and real travel stories from the Bhuraro community.",
  "url": "<?php echo htmlspecialchars(rtrim(SITE_URL, '/') . '/blog.php', ENT_QUOTES, 'UTF-8'); ?>",
  "publisher": {
    "@type": "Organization",
    "name": "Bhuraro",
    "url": "<?php echo htmlspecialchars(SITE_URL, ENT_QUOTES, 'UTF-8'); ?>"
  },
  "about": {
    "@type": "Thing",
    "name": "Travel",
    "description": "Online travel booking, cheap flights, hotel deals, tour packages, adventure tours, holiday packages"
  }
}
</script>
<?php endif; ?>

<style>
/* ── Blog-specific styles ──────────────────────────────────────────────────── */
.blog-hero {
    padding: 72px 0 40px;
    background: linear-gradient(135deg, #020b1c 0%, #0a1e3d 60%, #0b3c5d 100%);
    color: #fff;
    position: relative;
    overflow: hidden;
}
.blog-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 70% 50%, rgba(11,132,255,.15) 0%, transparent 70%);
    pointer-events: none;
}
.blog-hero-inner { max-width: 700px; position: relative; z-index: 1; }
.blog-hero h1 { font-size: clamp(26px,4vw,40px); font-weight: 800; margin-bottom: 12px; letter-spacing: -.5px; }
.blog-hero p { color: #c0d9f0; font-size: 16px; line-height: 1.6; margin-bottom: 20px; }
.blog-kw-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.blog-kw-chip {
    font-size: 11px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
    padding: 4px 10px; border-radius: 999px;
    background: rgba(11,132,255,.2); border: 1px solid rgba(11,132,255,.4);
    color: #7ec8ff;
}

/* ── Category Nav ──────────────────────────────────────────────────────────── */
.blog-cat-nav {
    background: #fff;
    border-bottom: 1px solid #e5e7eb;
    position: sticky; top: 64px; z-index: 100;
}
.blog-cat-nav-inner {
    max-width: 1200px; margin: 0 auto; padding: 0 24px;
    display: flex; gap: 4px; overflow-x: auto; scrollbar-width: none;
}
.blog-cat-nav-inner::-webkit-scrollbar { display: none; }
.cat-btn {
    flex-shrink: 0; padding: 14px 18px; font-size: 14px; font-weight: 600;
    color: #6b7280; background: none; border: none; cursor: pointer;
    border-bottom: 3px solid transparent; transition: all .2s; white-space: nowrap;
}
.cat-btn:hover, .cat-btn.active { color: #0b84ff; border-bottom-color: #0b84ff; }

/* ── Blog Grid ─────────────────────────────────────────────────────────────── */
.blog-grid-wrap { max-width: 1200px; margin: 0 auto; padding: 40px 24px 72px; }
.blog-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 28px;
}
.blog-card {
    background: #fff; border-radius: 18px; overflow: hidden;
    box-shadow: 0 4px 20px rgba(0,0,0,.07);
    display: flex; flex-direction: column;
    transition: transform .2s, box-shadow .2s;
    border: 1px solid #f0f0f0;
}
.blog-card:hover { transform: translateY(-4px); box-shadow: 0 12px 36px rgba(11,132,255,.12); }
.blog-card-img {
    height: 200px; position: relative; overflow: hidden;
}
.blog-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
.blog-card:hover .blog-card-img img { transform: scale(1.04); }
.card-type-badge {
    position: absolute; top: 12px; left: 12px;
    font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
    padding: 4px 10px; border-radius: 999px; backdrop-filter: blur(8px);
    color: #fff;
}
.badge-guide    { background: rgba(11,132,255,.85); }
.badge-itinerary{ background: rgba(16,185,129,.85); }
.badge-story    { background: rgba(245,158,11,.85); }
.badge-tips     { background: rgba(139,92,246,.85); }
.card-read-time {
    position: absolute; bottom: 10px; right: 12px;
    font-size: 11px; color: #fff; font-weight: 600;
    background: rgba(0,0,0,.45); padding: 3px 8px; border-radius: 999px;
    backdrop-filter: blur(4px);
}
.blog-card-body { padding: 20px; flex: 1; display: flex; flex-direction: column; }
.card-dest-chip {
    font-size: 11px; font-weight: 600; color: #0b84ff; text-transform: uppercase;
    letter-spacing: .06em; margin-bottom: 6px; display: flex; align-items: center; gap: 4px;
}
.card-dest-chip::before { content: '📍'; font-size: 11px; }
.blog-card h2 {
    font-size: 17px; font-weight: 700; color: #111; margin-bottom: 8px;
    line-height: 1.35; display: -webkit-box; -webkit-line-clamp: 3;
    -webkit-box-orient: vertical; overflow: hidden;
}
.blog-card-excerpt {
    font-size: 13px; line-height: 1.55; color: #6b7280;
    margin-bottom: 14px; flex: 1;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.card-footer {
    display: flex; align-items: center; justify-content: space-between;
    border-top: 1px solid #f3f4f6; padding-top: 12px; margin-top: auto;
}
.card-author { font-size: 12px; color: #9ca3af; }
.card-author strong { color: #374151; }
.card-read-link {
    font-size: 13px; font-weight: 700; color: #0b84ff;
    text-decoration: none; display: flex; align-items: center; gap: 4px;
    transition: gap .2s;
}
.card-read-link:hover { gap: 8px; }

/* ── Article View ──────────────────────────────────────────────────────────── */
.article-wrap { max-width: 780px; margin: 0 auto; padding: 48px 24px 80px; }
.article-category {
    font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase;
    color: #0b84ff; margin-bottom: 10px;
}
.article-title {
    font-size: clamp(24px, 4vw, 38px); font-weight: 800; color: #0f172a;
    margin-bottom: 14px; line-height: 1.2;
}
.article-meta {
    display: flex; align-items: center; flex-wrap: wrap; gap: 12px;
    font-size: 13px; color: #6b7280; margin-bottom: 24px;
}
.article-meta-sep { color: #d1d5db; }
.article-img {
    border-radius: 18px; overflow: hidden;
    box-shadow: 0 16px 48px rgba(15,23,42,.18);
    margin-bottom: 32px;
}
.article-img img { width: 100%; display: block; object-fit: cover; max-height: 460px; }
.article-body {
    font-size: 17px; line-height: 1.85; color: #1e293b;
}
.article-body p { margin-bottom: 1.4em; }
.article-body strong { color: #0f172a; }
.article-cta-box {
    margin-top: 40px; padding: 24px 28px; border-radius: 16px;
    background: linear-gradient(135deg, #eff6ff, #dbeafe);
    border: 1px solid #bfdbfe;
}
.article-cta-box p { font-size: 15px; color: #1e40af; margin-bottom: 10px; font-weight: 600; }
.article-cta-box a { color: #0b84ff; font-weight: 700; text-decoration: none; }
.article-cta-box a:hover { text-decoration: underline; }
.back-link {
    margin-top: 28px; display: inline-flex; align-items: center; gap: 6px;
    color: #0b84ff; font-size: 14px; font-weight: 600; text-decoration: none;
}
.back-link:hover { text-decoration: underline; }

/* ── Related Articles ──────────────────────────────────────────────────────── */
.related-section { border-top: 1px solid #e5e7eb; padding-top: 40px; margin-top: 48px; }
.related-section h3 { font-size: 20px; font-weight: 700; margin-bottom: 20px; color: #111; }
.related-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(220px,1fr)); gap: 18px; }
.related-card {
    border-radius: 14px; overflow: hidden; border: 1px solid #e5e7eb;
    transition: box-shadow .2s; display: flex; flex-direction: column;
}
.related-card:hover { box-shadow: 0 8px 24px rgba(11,132,255,.12); }
.related-card img { width: 100%; height: 130px; object-fit: cover; }
.related-card-body { padding: 12px 14px; }
.related-card h4 { font-size: 14px; font-weight: 700; color: #111; margin-bottom: 4px; line-height: 1.3; }
.related-card a { text-decoration: none; }
.related-card-dest { font-size: 11px; color: #6b7280; }

/* ── No results ────────────────────────────────────────────────────────────── */
.no-articles {
    text-align: center; padding: 60px 20px; color: #6b7280;
    grid-column: 1 / -1;
}
.no-articles p { font-size: 16px; }

@media (max-width: 640px) {
    .blog-grid { grid-template-columns: 1fr; }
}
</style>

<!-- ── Hero ──────────────────────────────────────────────────────────────────── -->
<section class="blog-hero" aria-label="Travel Blog Hero">
    <div class="container">
        <div class="blog-hero-inner">
            <h1>Bhuraro Travel Blog: Guides, Stories & Deals</h1>
            <p>Expert travel guides, real travel stories, adventure tour ideas and proven budget travel tips — all in one place. Use our online travel booking tools to turn inspiration into action with cheap flights, hotel deals, tour packages and car rental.</p>
            <nav class="blog-kw-chips" aria-label="Blog topics">
                <span class="blog-kw-chip">Travel Guides</span>
                <span class="blog-kw-chip">Adventure Tours</span>
                <span class="blog-kw-chip">Budget Travel Tips</span>
                <span class="blog-kw-chip">Solo Travel Tips</span>
                <span class="blog-kw-chip">Bali Honeymoon</span>
                <span class="blog-kw-chip">Backpacking Guide</span>
                <span class="blog-kw-chip">Travel Itinerary</span>
                <span class="blog-kw-chip">Luxury Tour Packages</span>
            </nav>
        </div>
    </div>
</section>

<?php if ($activePost): ?>
<!-- ── Single Article View ────────────────────────────────────────────────────── -->
<main class="article-wrap" itemscope itemtype="https://schema.org/BlogPosting">

    <p class="article-category">
        <?php $t = ucfirst($activePost['type'] ?? 'guide'); echo htmlspecialchars($t, ENT_QUOTES, 'UTF-8'); ?>
        · Travel <?php echo htmlspecialchars($activePost['type'] ?? 'guide', ENT_QUOTES, 'UTF-8'); ?>
    </p>

    <h1 class="article-title" itemprop="headline">
        <?php echo htmlspecialchars($activePost['title'], ENT_QUOTES, 'UTF-8'); ?>
    </h1>

    <div class="article-meta">
        <?php if (!empty($activePost['author'])): ?>
            <span>✍️ <strong><?php echo htmlspecialchars($activePost['author'], ENT_QUOTES, 'UTF-8'); ?></strong></span>
            <span class="article-meta-sep">·</span>
        <?php endif; ?>
        <time itemprop="datePublished" datetime="<?php echo htmlspecialchars($activePost['published_at'] ?? '', ENT_QUOTES, 'UTF-8'); ?>">
            <?php echo date('F j, Y', strtotime($activePost['published_at'] ?? 'now')); ?>
        </time>
        <?php if (!empty($activePost['destination'])): ?>
            <span class="article-meta-sep">·</span>
            <span itemprop="about">📍 <?php echo htmlspecialchars($activePost['destination'], ENT_QUOTES, 'UTF-8'); ?></span>
        <?php endif; ?>
        <?php if (!empty($activePost['read_time'])): ?>
            <span class="article-meta-sep">·</span>
            <span>⏱ <?php echo htmlspecialchars($activePost['read_time'], ENT_QUOTES, 'UTF-8'); ?></span>
        <?php endif; ?>
    </div>

    <?php if (!empty($activePost['image'])): ?>
        <div class="article-img">
            <img src="<?php echo htmlspecialchars($activePost['image'], ENT_QUOTES, 'UTF-8'); ?>"
                 alt="<?php echo htmlspecialchars($activePost['title'], ENT_QUOTES, 'UTF-8'); ?>"
                 itemprop="image" width="780" height="460" loading="lazy">
        </div>
    <?php endif; ?>

    <div class="article-body" itemprop="articleBody">
        <?php
        $bodyText = $activePost['content'] ?? '';
        // Convert **bold** markdown-like syntax to <strong>
        $bodyText = preg_replace('/\*\*(.+?)\*\*/', '<strong>$1</strong>', $bodyText);
        // Convert newlines to paragraphs
        $paragraphs = preg_split('/\n\n+/', trim($bodyText));
        foreach ($paragraphs as $para) {
            $para = trim($para);
            if ($para === '') continue;
            // If it starts with - it's a bullet list fragment — wrap in <p>
            echo '<p>' . nl2br(htmlspecialchars($para, ENT_QUOTES, 'UTF-8')) . '</p>';
        }
        ?>
    </div>

    <div class="article-cta-box" role="complementary" aria-label="Book this trip">
        <p>Ready to turn this guide into reality?</p>
        <p>
            Use <a href="index.php">Bhuraro</a> to
            <a href="index.php">compare cheap flights</a>,
            <a href="hotels.php">find hotel deals</a> and
            <a href="packages.php">browse holiday packages</a> for
            <strong><?php echo htmlspecialchars($activePost['destination'] ?: 'your next destination', ENT_QUOTES, 'UTF-8'); ?></strong>
            — all in one travel booking site.
        </p>
    </div>

    <a href="blog.php" class="back-link">← Back to all travel blog articles</a>

    <!-- Related Articles -->
    <?php
    $related = array_filter($posts, function($p) use ($activePost) {
        return $p['slug'] !== $activePost['slug'] &&
               (!empty($p['type']) && $p['type'] === $activePost['type']
                || !empty($p['destination']) && $p['destination'] === ($activePost['destination'] ?? ''));
    });
    $related = array_slice(array_values($related), 0, 3);
    if ($related):
    ?>
    <section class="related-section">
        <h3>More Travel Guides You'll Love</h3>
        <div class="related-grid">
            <?php foreach ($related as $r): ?>
                <article class="related-card" itemscope itemtype="https://schema.org/BlogPosting">
                    <?php if (!empty($r['image'])): ?>
                        <img src="<?php echo htmlspecialchars($r['image'], ENT_QUOTES, 'UTF-8'); ?>"
                             alt="<?php echo htmlspecialchars($r['title'], ENT_QUOTES, 'UTF-8'); ?>"
                             loading="lazy" width="300" height="130">
                    <?php endif; ?>
                    <div class="related-card-body">
                        <h4 itemprop="headline">
                            <a href="blog.php?slug=<?php echo urlencode($r['slug']); ?>"
                               style="color:#111; text-decoration:none;">
                                <?php echo htmlspecialchars($r['title'], ENT_QUOTES, 'UTF-8'); ?>
                            </a>
                        </h4>
                        <p class="related-card-dest">📍 <?php echo htmlspecialchars($r['destination'] ?? '', ENT_QUOTES, 'UTF-8'); ?></p>
                    </div>
                </article>
            <?php endforeach; ?>
        </div>
    </section>
    <?php endif; ?>

</main>

<?php else: ?>

<!-- ── Blog Index (Grid) ──────────────────────────────────────────────────────── -->
<nav class="blog-cat-nav" aria-label="Blog categories">
    <div class="blog-cat-nav-inner">
        <button class="cat-btn active" data-cat="all" onclick="filterCat('all',this)">All Articles</button>
        <button class="cat-btn" data-cat="guide" onclick="filterCat('guide',this)">Destination Guides</button>
        <button class="cat-btn" data-cat="itinerary" onclick="filterCat('itinerary',this)">Itineraries</button>
        <button class="cat-btn" data-cat="story" onclick="filterCat('story',this)">Travel Stories</button>
        <button class="cat-btn" data-cat="tips" onclick="filterCat('tips',this)">Travel Tips</button>
    </div>
</nav>

<main class="blog-grid-wrap">
    <div class="blog-grid" id="blogGrid">
        <?php foreach ($posts as $post):
            $type       = $post['type'] ?? 'guide';
            $badgeClass = 'badge-' . htmlspecialchars($type, ENT_QUOTES, 'UTF-8');
            $typeLabel  = ucfirst($type);
        ?>
        <article class="blog-card"
                 data-type="<?php echo htmlspecialchars($type, ENT_QUOTES, 'UTF-8'); ?>"
                 itemscope itemtype="https://schema.org/BlogPosting">

            <div class="blog-card-img">
                <?php if (!empty($post['image'])): ?>
                    <img src="<?php echo htmlspecialchars($post['image'], ENT_QUOTES, 'UTF-8'); ?>"
                         alt="<?php echo htmlspecialchars($post['title'], ENT_QUOTES, 'UTF-8'); ?>"
                         loading="lazy" width="400" height="200">
                <?php else: ?>
                    <div style="width:100%;height:100%;background:linear-gradient(135deg,#0a1e3d,#0b84ff);"></div>
                <?php endif; ?>
                <span class="card-type-badge <?php echo $badgeClass; ?>"><?php echo htmlspecialchars($typeLabel, ENT_QUOTES, 'UTF-8'); ?></span>
                <?php if (!empty($post['read_time'])): ?>
                    <span class="card-read-time">⏱ <?php echo htmlspecialchars($post['read_time'], ENT_QUOTES, 'UTF-8'); ?></span>
                <?php endif; ?>
            </div>

            <div class="blog-card-body">
                <p class="card-dest-chip">
                    <?php echo htmlspecialchars($post['destination'] ?? 'Global', ENT_QUOTES, 'UTF-8'); ?>
                </p>
                <h2 itemprop="headline">
                    <?php echo htmlspecialchars($post['title'], ENT_QUOTES, 'UTF-8'); ?>
                </h2>
                <p class="blog-card-excerpt">
                    <?php echo htmlspecialchars($post['excerpt'] ?? '', ENT_QUOTES, 'UTF-8'); ?>
                </p>
                <div class="card-footer">
                    <p class="card-author">
                        By <strong><?php echo htmlspecialchars($post['author'] ?? 'Bhuraro Blog', ENT_QUOTES, 'UTF-8'); ?></strong>
                        <br>
                        <time itemprop="datePublished" datetime="<?php echo htmlspecialchars($post['published_at'] ?? '', ENT_QUOTES, 'UTF-8'); ?>">
                            <?php echo date('M j, Y', strtotime($post['published_at'] ?? 'now')); ?>
                        </time>
                    </p>
                    <a href="blog.php?slug=<?php echo urlencode($post['slug']); ?>"
                       class="card-read-link"
                       itemprop="url">
                        Read guide →
                    </a>
                </div>
            </div>
        </article>
        <?php endforeach; ?>

        <p class="no-articles" id="noArticles" style="display:none;">
            No articles found in this category yet. <a href="blog.php" style="color:#0b84ff;">View all travel guides →</a>
        </p>
    </div>

    <!-- SEO keyword paragraph (indexed by Google, useful for people) -->
    <section style="margin-top:64px; padding:40px 32px; background:#f8fafc; border-radius:20px; border:1px solid #e5e7eb;" aria-label="About this travel blog">
        <h2 style="font-size:22px;font-weight:800;color:#0f172a;margin-bottom:12px;">About the Bhuraro Travel Blog</h2>
        <p style="font-size:15px;color:#374151;line-height:1.75;max-width:760px;">
            The Bhuraro Travel Blog is your go-to resource for honest travel guides, practical travel itinerary planner advice,
            budget travel tips for India and Southeast Asia, and inspiring travel stories from real travellers around the world.
            Whether you're planning a solo adventure, a family holiday package, a Bali honeymoon, a Kenya safari adventure tour,
            or your very first backpacking travel guide to Europe — we have expert content to guide you from the first search to the final boarding gate.
            Each article is designed to help you book cheap flights, discover the best hotel deals, compare flights across 500+ airlines,
            and find the perfect tour packages and holiday packages for any budget. Start with our travel guides or share your own
            experiences on our <a href="travel-stories.php" style="color:#0b84ff;font-weight:600;">Travel Stories</a> page.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;">
            <?php
            $seoTags = [
                'Cheap Flights','Hotel Deals','Tour Packages','Holiday Packages','Car Rental',
                'Adventure Tours','Travel Insurance','Airport Transfers','Solo Travel Tips',
                'Family Holiday','Budget Travel Tips','Luxury Tour Packages','Backpacking Guide',
                'Travel Itinerary Planner','Bali Honeymoon Packages','New Zealand Travel Deals'
            ];
            foreach ($seoTags as $tag): ?>
                <a href="blog.php" style="font-size:12px;padding:5px 12px;border-radius:999px;background:#e0f0ff;color:#0b84ff;text-decoration:none;font-weight:600;">
                    <?php echo htmlspecialchars($tag, ENT_QUOTES, 'UTF-8'); ?>
                </a>
            <?php endforeach; ?>
        </div>
    </section>
</main>

<script>
function filterCat(cat, btn) {
    document.querySelectorAll('.cat-btn').forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    var cards   = document.querySelectorAll('#blogGrid .blog-card');
    var noMsg   = document.getElementById('noArticles');
    var visible = 0;
    cards.forEach(function(card) {
        var show = cat === 'all' || card.getAttribute('data-type') === cat;
        card.style.display = show ? '' : 'none';
        if (show) visible++;
    });
    noMsg.style.display = visible === 0 ? 'grid' : 'none';
}
</script>

<?php endif; ?>

<?php include 'includes/footer.php'; ?>
