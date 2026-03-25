<?php
/**
 * articles.php — Bhuraro Travel Articles & FAQs
 * SEO: target "how to", "best of", and listicle queries to win Rich Snippets.
 */
$pageTitle       = 'Travel Articles, Tips & Expert Advice — Bhuraro';
$metaDescription = 'Expert travel articles, how-to guides, safety tips, and listicles for Indian travellers. Discover the best holiday packages, cheap flights hacks, and travel insurance advice.';
$metaKeywords    = 'travel articles, cheap flights, holiday packages, travel insurance, family holiday, luxury tour packages, solo travel tips, budget travel tips, airport transfers, best destinations to visit, travel guides';

$articlesFile = __DIR__ . '/data/articles.json';
$articles    = [];

if (file_exists($articlesFile)) {
    $json    = file_get_contents($articlesFile);
    $decoded = json_decode($json, true);
    if (is_array($decoded)) {
        $articles = $decoded;
    }
}

// ── Determine if single-article view ──────────────────────────────────────────
$activeArticle = null;
if (isset($_GET['slug'])) {
    $slug = preg_replace('/[^a-z0-9\-]/i', '', $_GET['slug']);
    foreach ($articles as $art) {
        if (!empty($art['slug']) && $art['slug'] === $slug) {
            $activeArticle = $art;
            break;
        }
    }
    if ($activeArticle) {
        $pageTitle       = htmlspecialchars($activeArticle['title'] . ' — Bhuraro Articles', ENT_QUOTES, 'UTF-8');
        $metaDescription = htmlspecialchars(substr($activeArticle['excerpt'] ?? $metaDescription, 0, 200), ENT_QUOTES, 'UTF-8');
        if (!empty($activeArticle['keywords']) && is_array($activeArticle['keywords'])) {
            $metaKeywords = implode(', ', $activeArticle['keywords']);
        }
    }
}

include 'includes/header.php';

// ── JSON-LD: Article + FAQPage structured data ────────────────────────────────
if ($activeArticle):
    $ldAuthor    = htmlspecialchars($activeArticle['author'] ?? 'Bhuraro Experts', ENT_QUOTES, 'UTF-8');
    $ldDate      = htmlspecialchars($activeArticle['published_at'] ?? date('Y-m-d'), ENT_QUOTES, 'UTF-8');
    $ldHeadline  = htmlspecialchars($activeArticle['title'], ENT_QUOTES, 'UTF-8');
    $ldDesc      = htmlspecialchars($activeArticle['excerpt'] ?? '', ENT_QUOTES, 'UTF-8');
    $ldKeywords  = !empty($activeArticle['keywords']) ? implode(', ', $activeArticle['keywords']) : $metaKeywords;
    $ldUrl       = htmlspecialchars(rtrim(SITE_URL, '/') . '/articles.php?slug=' . urlencode($activeArticle['slug']), ENT_QUOTES, 'UTF-8');
    $ldImage     = !empty($activeArticle['image']) ? $activeArticle['image'] : htmlspecialchars(rtrim(SITE_URL, '/') . '/assets/images/logo_with_png.png', ENT_QUOTES, 'UTF-8');
    
    // FAQ Schema Generation
    $faqSchema = '';
    if (!empty($activeArticle['faqs']) && is_array($activeArticle['faqs'])) {
        $faqEntities = [];
        foreach ($activeArticle['faqs'] as $faq) {
            $faqEntities[] = '{
                "@type": "Question",
                "name": "' . htmlspecialchars(str_replace('"', '\"', $faq['q']), ENT_QUOTES, 'UTF-8') . '",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "' . htmlspecialchars(str_replace('"', '\"', $faq['a']), ENT_QUOTES, 'UTF-8') . '"
                }
            }';
        }
        $faqSchema = '
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [' . implode(',', $faqEntities) . ']
        }
        </script>';
    }
?>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Article",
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
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "<?php echo $ldUrl; ?>"
  },
  "image": "<?php echo $ldImage; ?>"
}
</script>
<?php echo $faqSchema; ?>

<?php else: ?>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Bhuraro Travel Articles",
  "description": "Expert travel articles, how-to guides, and listicles for planning perfect holiday packages and finding cheap flights.",
  "url": "<?php echo htmlspecialchars(rtrim(SITE_URL, '/') . '/articles.php', ENT_QUOTES, 'UTF-8'); ?>"
}
</script>
<?php endif; ?>

<style>
/* ── Styles ────────────────────────────────────────────────────────────────── */
.articles-hero {
    padding: 72px 0 40px;
    background: linear-gradient(135deg, #1e022c 0%, #3e0a5c 60%, #5d0b43 100%);
    color: #fff;
    position: relative;
    overflow: hidden;
}
.articles-hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at 70% 50%, rgba(255,255,255,.1) 0%, transparent 70%);
    pointer-events: none;
}
.articles-hero-inner { max-width: 700px; position: relative; z-index: 1; margin: 0 auto; text-align: center; }
.articles-hero h1 { font-size: clamp(26px,4vw,40px); font-weight: 800; margin-bottom: 12px; letter-spacing: -.5px; }
.articles-hero p { color: #f3e8ff; font-size: 16px; line-height: 1.6; margin-bottom: 20px; }

/* ── Article Detail ────────────────────────────────────────────────────────── */
.art-detail-wrap { max-width: 800px; margin: 0 auto; padding: 48px 24px 80px; }
.art-cat { font-size: 12px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: #9333ea; margin-bottom: 10px; }
.art-title { font-size: clamp(26px, 4vw, 42px); font-weight: 800; color: #111; margin-bottom: 16px; line-height: 1.25; }
.art-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 14px; color: #6b7280; margin-bottom: 32px; border-bottom: 1px solid #e5e7eb; padding-bottom: 20px; }
.art-meta strong { color: #111; }
.art-img { border-radius: 16px; overflow: hidden; margin-bottom: 40px; }
.art-img img { width: 100%; display: block; object-fit: cover; max-height: 400px; }
.art-content { font-size: 18px; line-height: 1.8; color: #374151; }
.art-content p { margin-bottom: 1.5em; }
.art-content strong { color: #111; font-size: 19px; }

/* FAQ Styles */
.faq-section { margin-top: 48px; padding-top: 40px; border-top: 2px solid #f3f4f6; }
.faq-section h2 { font-size: 24px; font-weight: 800; color: #111; margin-bottom: 24px; }
.faq-box { background: #f9fafb; border-radius: 12px; padding: 24px; margin-bottom: 16px; border: 1px solid #e5e7eb; }
.faq-q { font-size: 18px; font-weight: 700; color: #111; margin-bottom: 12px; }
.faq-a { font-size: 16px; color: #4b5563; line-height: 1.6; }

nav a.back { display: inline-flex; align-items: center; gap: 8px; color: #9333ea; font-weight: 700; text-decoration: none; margin-top: 40px; }
nav a.back:hover { text-decoration: underline; }

/* ── Grid List ─────────────────────────────────────────────────────────────── */
.art-grid-wrap { max-width: 1200px; margin: 0 auto; padding: 40px 24px 80px; }
.art-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 32px; }
.art-card {
    background: #fff; border-radius: 16px; overflow: hidden;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 12px rgba(0,0,0,.05); display: flex; flex-direction: column;
    transition: transform .2s, box-shadow .2s;
}
.art-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(147,51,234,.15); }
.art-card-img { height: 180px; overflow: hidden; position: relative; }
.art-card-img img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
.art-card:hover .art-card-img img { transform: scale(1.05); }
.art-card-cat {
    position: absolute; top: 12px; left: 12px;
    background: rgba(147,51,234,.9); color: #fff; font-size: 11px; font-weight: 700;
    padding: 4px 12px; border-radius: 999px; text-transform: uppercase; letter-spacing: .05em; backdrop-filter: blur(4px);
}
.art-card-body { padding: 24px; flex: 1; display: flex; flex-direction: column; }
.art-card-title { font-size: 18px; font-weight: 800; color: #111; margin-bottom: 12px; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.art-card-exc { font-size: 14px; color: #6b7280; line-height: 1.6; margin-bottom: 20px; flex: 1; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
.art-card-foot { display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #f3f4f6; padding-top: 16px; }
.art-card-btn { color: #9333ea; font-size: 14px; font-weight: 700; text-decoration: none; }
</style>

<?php if ($activeArticle): ?>
<!-- ── Article Detail View ────────────────────────────────────────────────────── -->
<main class="art-detail-wrap" itemscope itemtype="https://schema.org/Article">
    <p class="art-cat"><?php echo htmlspecialchars($activeArticle['category'] ?? 'Article', ENT_QUOTES, 'UTF-8'); ?></p>
    <h1 class="art-title" itemprop="headline"><?php echo htmlspecialchars($activeArticle['title'], ENT_QUOTES, 'UTF-8'); ?></h1>
    
    <div class="art-meta">
        <span>By <strong><?php echo htmlspecialchars($activeArticle['author'] ?? 'Experts', ENT_QUOTES, 'UTF-8'); ?></strong></span>
        <span>&bull;</span>
        <time itemprop="datePublished" datetime="<?php echo htmlspecialchars($activeArticle['published_at'] ?? '', ENT_QUOTES, 'UTF-8'); ?>">
            <?php echo date('F j, Y', strtotime($activeArticle['published_at'] ?? 'now')); ?>
        </time>
        <span>&bull;</span>
        <span>⏱ <?php echo htmlspecialchars($activeArticle['read_time'] ?? '5 min', ENT_QUOTES, 'UTF-8'); ?></span>
    </div>

    <?php if (!empty($activeArticle['image'])): ?>
    <div class="art-img">
        <img src="<?php echo htmlspecialchars($activeArticle['image'], ENT_QUOTES, 'UTF-8'); ?>"
             alt="<?php echo htmlspecialchars($activeArticle['title'], ENT_QUOTES, 'UTF-8'); ?>"
             itemprop="image" loading="lazy">
    </div>
    <?php endif; ?>

    <div class="art-content" itemprop="articleBody">
        <?php
        $bodyText = $activeArticle['content'] ?? '';
        $bodyText = preg_replace('/\*\*(.+?)\*\*/', '<strong>$1</strong>', $bodyText);
        $paragraphs = preg_split('/\n\n+/', trim($bodyText));
        foreach ($paragraphs as $para) {
            $para = trim($para);
            if ($para === '') continue;
            echo '<p>' . nl2br(htmlspecialchars($para, ENT_QUOTES, 'UTF-8')) . '</p>';
        }
        ?>
    </div>

    <?php if (!empty($activeArticle['faqs'])): ?>
    <section class="faq-section">
        <h2>Frequently Asked Questions</h2>
        <?php foreach ($activeArticle['faqs'] as $faq): ?>
        <div class="faq-box">
            <h3 class="faq-q"><?php echo htmlspecialchars($faq['q'], ENT_QUOTES, 'UTF-8'); ?></h3>
            <p class="faq-a"><?php echo htmlspecialchars($faq['a'], ENT_QUOTES, 'UTF-8'); ?></p>
        </div>
        <?php endforeach; ?>
    </section>
    <?php endif; ?>

    <nav>
        <a href="articles.php" class="back">← Back to all travel articles</a>
    </nav>
</main>

<?php else: ?>
<!-- ── Articles Grid ──────────────────────────────────────────────────────────── -->
<section class="articles-hero" aria-label="Articles Hero">
    <div class="container">
        <div class="articles-hero-inner">
            <h1>Travel Advice, Tips & Industry Secrets</h1>
            <p>From finding mistake fares and hacking your family holiday budget, to solo travel safety guides and comprehensive travel insurance breakdowns — read our deeply researched travel articles.</p>
        </div>
    </div>
</section>

<main class="art-grid-wrap">
    <?php if (empty($articles)): ?>
        <p style="text-align:center;color:#6b7280;">More articles coming soon.</p>
    <?php else: ?>
        <div class="art-grid">
            <?php foreach ($articles as $art): ?>
            <article class="art-card" itemscope itemtype="https://schema.org/Article">
                <div class="art-card-img">
                    <?php if (!empty($art['image'])): ?>
                        <img src="<?php echo htmlspecialchars($art['image'], ENT_QUOTES, 'UTF-8'); ?>" alt="<?php echo htmlspecialchars($art['title'], ENT_QUOTES, 'UTF-8'); ?>" loading="lazy">
                    <?php else: ?>
                        <div style="width:100%;height:100%;background:linear-gradient(135deg,#3e0a5c,#9333ea);"></div>
                    <?php endif; ?>
                    <span class="art-card-cat"><?php echo htmlspecialchars($art['category'] ?? 'Guide', ENT_QUOTES, 'UTF-8'); ?></span>
                </div>
                <div class="art-card-body">
                    <h2 class="art-card-title" itemprop="headline"><?php echo htmlspecialchars($art['title'], ENT_QUOTES, 'UTF-8'); ?></h2>
                    <p class="art-card-exc"><?php echo htmlspecialchars($art['excerpt'] ?? '', ENT_QUOTES, 'UTF-8'); ?></p>
                    <div class="art-card-foot">
                        <span style="font-size:12px;color:#9ca3af;"><time itemprop="datePublished" datetime="<?php echo htmlspecialchars($art['published_at'] ?? '', ENT_QUOTES, 'UTF-8'); ?>"><?php echo date('M j, Y', strtotime($art['published_at'] ?? 'now')); ?></time></span>
                        <a href="articles.php?slug=<?php echo urlencode($art['slug']); ?>" class="art-card-btn" itemprop="url">Read article →</a>
                    </div>
                </div>
            </article>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</main>
<?php endif; ?>

<?php include 'includes/footer.php'; ?>
