<?php
/**
 * travel-stories.php — Bhuraro Community Travel Stories
 * SEO: travel stories, travel reviews, user generated content, travel agency,
 *      adventure tours, budget travel tips, solo travel tips, best destinations to visit,
 *      online travel booking, holiday packages, tour packages, travel blog
 */
$pageTitle       = 'Travel Stories & Reviews — Share Your Journey | Bhuraro';
$metaDescription = 'Read real travel stories and reviews from the Bhuraro community. Discover adventure tours, budget travel tips, solo travel experiences and holiday package reviews — then share your own journey to inspire other travellers.';
$metaKeywords    = 'travel stories, travel reviews, travel blog, adventure tours, budget travel tips, solo travel tips, holiday packages, tour packages, best destinations to visit, travel agency, online travel booking, user generated content, travel guides, family holiday packages, backpacking travel guide';

$storiesFile = __DIR__ . '/data/user_stories.json';
$errors  = [];
$success = false;

// ── Handle form submission ─────────────────────────────────────────────────────
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name        = trim($_POST['name']        ?? '');
    $email       = trim($_POST['email']       ?? '');
    $destination = trim($_POST['destination'] ?? '');
    $trip_type   = trim($_POST['trip_type']   ?? 'Solo');
    $title       = trim($_POST['title']       ?? '');
    $story       = trim($_POST['story']       ?? '');
    $rating      = isset($_POST['rating']) ? (int) $_POST['rating'] : 0;

    if ($name === '')               { $errors[] = 'Please enter your name.'; }
    if ($destination === '')        { $errors[] = 'Please add your destination or trip name.'; }
    if ($title === '')              { $errors[] = 'Please give your story a short title.'; }
    if (strlen($story) < 40)       { $errors[] = 'Your travel story is a bit short — please write at least 40 characters.'; }
    if ($rating < 1 || $rating > 5) { $rating = 5; }

    if (!$errors) {
        $existing = [];
        if (file_exists($storiesFile)) {
            $json = file_get_contents($storiesFile);
            $dec  = json_decode($json, true);
            if (is_array($dec)) { $existing = $dec; }
        }
        $auto_keywords = ['travel stories', 'travel reviews', strtolower(trim($destination))];
        $existing[] = [
            'id'          => 'story-' . uniqid(),
            'name'        => $name,
            'email'       => $email,   // stored only, never displayed
            'destination' => $destination,
            'trip_type'   => $trip_type,
            'title'       => $title,
            'story'       => $story,
            'rating'      => $rating,
            'keywords'    => $auto_keywords,
            'created_at'  => date(DATE_ATOM),
        ];
        file_put_contents($storiesFile, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
        $success = true;
    }
}

// ── Load stories ───────────────────────────────────────────────────────────────
$stories = [];
if (file_exists($storiesFile)) {
    $json    = file_get_contents($storiesFile);
    $decoded = json_decode($json, true);
    if (is_array($decoded)) {
        usort($decoded, fn($a, $b) => strtotime($b['created_at'] ?? 'now') <=> strtotime($a['created_at'] ?? 'now'));
        $stories = $decoded;
    }
}

// Aggregate rating for JSON-LD
$totalRating = 0;
$ratingCount = count($stories);
foreach ($stories as $s) { $totalRating += (int)($s['rating'] ?? 5); }
$avgRating = $ratingCount > 0 ? round($totalRating / $ratingCount, 1) : 5.0;

include 'includes/header.php';
?>

<!-- JSON-LD: LocalBusiness + AggregateRating + ItemList of Reviews -->
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "name": "Bhuraro",
  "url": "<?php echo htmlspecialchars(SITE_URL, ENT_QUOTES, 'UTF-8'); ?>",
  "description": "Bhuraro is an online travel booking platform for cheap flights, hotel deals, tour packages and holiday packages.",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "<?php echo $avgRating; ?>",
    "bestRating": "5",
    "worstRating": "1",
    "ratingCount": "<?php echo max($ratingCount, 1); ?>"
  }
}
</script>

<style>
/* ── Travel Stories Styles ─────────────────────────────────────────────────── */
.stories-hero {
    padding: 72px 0 40px;
    background: linear-gradient(135deg, #020b1c 0%, #0a1e3d 55%, #14532d 100%);
    color: #fff; position: relative; overflow: hidden;
}
.stories-hero::before {
    content: '';
    position: absolute; inset: 0;
    background: radial-gradient(ellipse at 30% 60%, rgba(16,185,129,.12) 0%, transparent 60%);
    pointer-events: none;
}
.stories-hero-inner { max-width: 660px; position: relative; z-index: 1; }
.stories-hero h1 { font-size: clamp(26px,4vw,40px); font-weight: 800; margin-bottom: 12px; }
.stories-hero p { color: #c0ddd0; font-size: 16px; line-height: 1.6; margin-bottom: 18px; }
.stories-stats {
    display: flex; gap: 24px; flex-wrap: wrap; margin-top: 8px;
}
.stories-stat {
    display: flex; flex-direction: column; align-items: center;
    background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.12);
    border-radius: 12px; padding: 10px 18px;
}
.stories-stat .stat-num { font-size: 22px; font-weight: 800; color: #6ee7b7; }
.stories-stat .stat-label { font-size: 11px; color: #a7d9c6; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; }

/* ── Main Layout ───────────────────────────────────────────────────────────── */
.stories-layout {
    max-width: 1200px; margin: 0 auto;
    padding: 48px 24px 80px;
    display: grid;
    grid-template-columns: minmax(0,1fr) minmax(0,1.6fr);
    gap: 48px;
    align-items: flex-start;
}
@media (max-width: 900px) {
    .stories-layout { grid-template-columns: 1fr; }
}

/* ── Form Card ─────────────────────────────────────────────────────────────── */
.form-card {
    background: #fff; border-radius: 20px;
    box-shadow: 0 8px 32px rgba(0,0,0,.08);
    border: 1px solid #e5e7eb;
    padding: 28px 28px 32px;
    position: sticky; top: 80px;
}
.form-card h2 { font-size: 20px; font-weight: 800; color: #0f172a; margin-bottom: 6px; }
.form-card > p { font-size: 14px; color: #6b7280; margin-bottom: 20px; line-height: 1.55; }
.form-group { display: flex; flex-direction: column; gap: 4px; margin-bottom: 14px; }
.form-label { font-size: 13px; font-weight: 700; color: #374151; }
.form-label .optional { font-weight: 400; color: #9ca3af; font-size: 12px; }
.form-input, .form-textarea, .form-select {
    width: 100%; padding: 10px 14px; font-size: 14px; font-family: inherit;
    border: 1.5px solid #e5e7eb; border-radius: 12px; background: #f9fafb;
    color: #111; transition: border-color .2s, box-shadow .2s; outline: none;
    box-sizing: border-box;
}
.form-input:focus, .form-textarea:focus, .form-select:focus {
    border-color: #0b84ff; box-shadow: 0 0 0 3px rgba(11,132,255,.1); background: #fff;
}
.form-textarea { resize: vertical; min-height: 120px; }
.char-counter { font-size: 11px; color: #9ca3af; text-align: right; margin-top: 2px; }
.char-counter.ready { color: #16a34a; }
.rating-group { display: flex; gap: 10px; }
.rating-option input[type="radio"] { display: none; }
.rating-option label {
    font-size: 24px; cursor: pointer; transition: transform .15s;
    filter: grayscale(1) opacity(.4);
    display: block;
}
.rating-option input[type="radio"]:checked ~ label,
.rating-option:hover ~ .rating-option label,
.rating-option:hover label { filter: none; transform: scale(1.15); }
.form-submit {
    width: 100%; padding: 13px; border-radius: 14px;
    background: linear-gradient(135deg, #0b84ff, #0055cc);
    color: #fff; font-size: 15px; font-weight: 700; border: none;
    cursor: pointer; transition: opacity .2s, transform .1s;
    margin-top: 8px;
}
.form-submit:hover { opacity: .9; transform: translateY(-1px); }
.alert-success {
    padding: 12px 16px; border-radius: 12px;
    background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0;
    font-size: 14px; margin-bottom: 16px; font-weight: 600;
}
.alert-error {
    padding: 12px 16px; border-radius: 12px;
    background: #fef2f2; color: #991b1b; border: 1px solid #fecaca;
    font-size: 14px; margin-bottom: 16px;
}
.alert-error ul { margin: 6px 0 0 18px; padding: 0; }

/* ── Stories Feed ──────────────────────────────────────────────────────────── */
.stories-feed h2 { font-size: 22px; font-weight: 800; color: #0f172a; margin-bottom: 20px; }
.stories-feed-empty { font-size: 15px; color: #6b7280; padding: 32px 0; }
.story-card {
    background: #fff; border-radius: 18px;
    border: 1px solid #e5e7eb;
    box-shadow: 0 4px 16px rgba(0,0,0,.05);
    padding: 22px 24px 20px;
    margin-bottom: 20px;
    transition: box-shadow .2s;
}
.story-card:hover { box-shadow: 0 8px 28px rgba(0,0,0,.09); }
.story-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 10px; }
.story-title { font-size: 17px; font-weight: 700; color: #0f172a; margin-bottom: 4px; }
.story-meta { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-bottom: 10px; }
.story-meta-by { font-size: 13px; color: #6b7280; }
.story-meta-by strong { color: #374151; }
.dest-badge {
    font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px;
    background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe;
    display: inline-flex; align-items: center; gap: 3px;
}
.trip-badge {
    font-size: 11px; font-weight: 700; padding: 3px 10px; border-radius: 999px;
    background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0;
}
.star-rating { color: #f59e0b; font-size: 17px; letter-spacing: 1px; flex-shrink: 0; }
.story-body {
    font-size: 14px; line-height: 1.7; color: #374151;
    max-height: 120px; overflow: hidden; position: relative;
    transition: max-height .4s ease;
}
.story-body.expanded { max-height: 2000px; }
.story-body::after {
    content: '';
    position: absolute; bottom: 0; left: 0; right: 0; height: 40px;
    background: linear-gradient(transparent, #fff);
    pointer-events: none; transition: opacity .3s;
}
.story-body.expanded::after { opacity: 0; }
.story-expand-btn {
    background: none; border: none; cursor: pointer;
    font-size: 13px; font-weight: 700; color: #0b84ff; padding: 6px 0 0;
}
.story-date { font-size: 12px; color: #9ca3af; margin-top: 8px; }

/* ── SEO info block ────────────────────────────────────────────────────────── */
.seo-info-block {
    margin-top: 48px; padding: 28px 32px;
    background: #f8fafc; border-radius: 18px; border: 1px solid #e5e7eb;
}
.seo-info-block h3 { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 8px; }
.seo-info-block p { font-size: 14px; color: #374151; line-height: 1.7; }
</style>

<!-- ── Hero ──────────────────────────────────────────────────────────────────── -->
<section class="stories-hero" aria-label="Travel Stories Hero">
    <div class="container">
        <div class="stories-hero-inner">
            <h1>Real Travel Stories &amp; Reviews</h1>
            <p>
                Browse authentic travel stories from the Bhuraro community — solo adventures, family holiday packages,
                adventure tours, budget travel tips and honeymoon experiences shared by real travellers just like you.
            </p>
            <div class="stories-stats">
                <div class="stories-stat">
                    <span class="stat-num"><?php echo count($stories); ?>+</span>
                    <span class="stat-label">Stories Shared</span>
                </div>
                <div class="stories-stat">
                    <span class="stat-num"><?php echo $avgRating; ?> ★</span>
                    <span class="stat-label">Avg Rating</span>
                </div>
                <div class="stories-stat">
                    <span class="stat-num">30+</span>
                    <span class="stat-label">Destinations</span>
                </div>
            </div>
        </div>
    </div>
</section>

<div class="stories-layout">

    <!-- ── FORM ──────────────────────────────────────────────────────────────── -->
    <aside>
        <div class="form-card" role="complementary" aria-label="Share your travel story">
            <h2>Share Your Travel Experience</h2>
            <p>
                Your honest review helps other travellers choose the right destination, tour packages, and airport transfers.
                Tell us your story — the highlights, the hidden gems, and the budget travel tips you discovered along the way.
            </p>

            <?php if ($success): ?>
                <div class="alert-success">✅ Thank you! Your travel story has been published to our community.</div>
            <?php endif; ?>
            <?php if ($errors): ?>
                <div class="alert-error">
                    <ul>
                        <?php foreach ($errors as $err): ?>
                            <li><?php echo htmlspecialchars($err, ENT_QUOTES, 'UTF-8'); ?></li>
                        <?php endforeach; ?>
                    </ul>
                </div>
            <?php endif; ?>

            <form method="post" action="travel-stories.php" novalidate>

                <div class="form-group">
                    <label class="form-label" for="name">Your Name</label>
                    <input type="text" id="name" name="name" class="form-input" required
                           placeholder="e.g. Priya Sharma"
                           value="<?php echo isset($name) ? htmlspecialchars($name, ENT_QUOTES, 'UTF-8') : ''; ?>">
                </div>

                <div class="form-group">
                    <label class="form-label" for="email">
                        Email <span class="optional">(optional — never displayed)</span>
                    </label>
                    <input type="email" id="email" name="email" class="form-input"
                           placeholder="your@email.com"
                           value="<?php echo isset($email) ? htmlspecialchars($email, ENT_QUOTES, 'UTF-8') : ''; ?>">
                </div>

                <div class="form-group">
                    <label class="form-label" for="destination">Destination / Trip</label>
                    <input type="text" id="destination" name="destination" class="form-input" required
                           placeholder="e.g. Bali honeymoon, New Zealand road trip"
                           value="<?php echo isset($destination) ? htmlspecialchars($destination, ENT_QUOTES, 'UTF-8') : ''; ?>">
                </div>

                <div class="form-group">
                    <label class="form-label" for="trip_type">Trip Type</label>
                    <select id="trip_type" name="trip_type" class="form-select">
                        <?php
                        $tripTypes = ['Solo','Couple','Family','Friends Group','Work Trip'];
                        foreach ($tripTypes as $tt):
                            $sel = (isset($trip_type) && $trip_type === $tt) ? 'selected' : '';
                        ?>
                            <option value="<?php echo $tt; ?>" <?php echo $sel; ?>><?php echo $tt; ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>

                <div class="form-group">
                    <label class="form-label" for="title">Story Title</label>
                    <input type="text" id="title" name="title" class="form-input" required
                           placeholder="Give your travel story a catchy title"
                           value="<?php echo isset($title) ? htmlspecialchars($title, ENT_QUOTES, 'UTF-8') : ''; ?>">
                </div>

                <div class="form-group">
                    <label class="form-label" for="story">Your Story</label>
                    <textarea id="story" name="story" class="form-textarea" required
                              placeholder="Describe your adventure — the flights, hotels, tours, food, surprises and the moments you'll never forget..."
                              oninput="updateCounter(this)"><?php echo isset($story) ? htmlspecialchars($story, ENT_QUOTES, 'UTF-8') : ''; ?></textarea>
                    <span class="char-counter" id="storyCounter">Minimum 40 characters</span>
                </div>

                <div class="form-group">
                    <label class="form-label">Overall Rating</label>
                    <div class="rating-group" id="starRating">
                        <?php for ($i = 1; $i <= 5; $i++): ?>
                            <span class="rating-option">
                                <input type="radio" name="rating" id="star<?php echo $i; ?>" value="<?php echo $i; ?>"
                                       <?php echo (isset($rating) && (int)$rating === $i) ? 'checked' : ($i === 5 ? 'checked' : ''); ?>>
                                <label for="star<?php echo $i; ?>" title="<?php echo $i; ?> star<?php echo $i > 1 ? 's' : ''; ?>">★</label>
                            </span>
                        <?php endfor; ?>
                    </div>
                </div>

                <button type="submit" class="form-submit" id="submitStoryBtn">
                    ✈️ Publish My Travel Story
                </button>
            </form>
        </div>
    </aside>

    <!-- ── STORIES FEED ───────────────────────────────────────────────────────── -->
    <section class="stories-feed" aria-label="Community travel stories">
        <h2>Latest Community Stories</h2>

        <?php if (!$stories): ?>
            <p class="stories-feed-empty">
                Be the first to share a travel story about your favourite destination, adventure tour or holiday package experience!
            </p>
        <?php else: ?>
            <?php foreach ($stories as $idx => $s):
                $starsCount = max(1, min(5, (int)($s['rating'] ?? 5)));
                $starsStr   = str_repeat('★', $starsCount) . str_repeat('☆', 5 - $starsCount);
                $tripType   = htmlspecialchars($s['trip_type'] ?? 'Solo', ENT_QUOTES, 'UTF-8');
                $storyEl    = 'story-body-' . $idx;
                $btnEl      = 'expand-btn-' . $idx;
            ?>
            <article class="story-card"
                     itemscope itemtype="https://schema.org/Review"
                     itemprop="review">

                <div class="story-header">
                    <div>
                        <h3 class="story-title" itemprop="name">
                            <?php echo htmlspecialchars($s['title'] ?? 'Travel Story', ENT_QUOTES, 'UTF-8'); ?>
                        </h3>
                    </div>
                    <div class="star-rating" itemprop="reviewRating" itemscope itemtype="https://schema.org/Rating">
                        <meta itemprop="ratingValue" content="<?php echo $starsCount; ?>">
                        <meta itemprop="bestRating" content="5">
                        <?php echo $starsStr; ?>
                    </div>
                </div>

                <div class="story-meta">
                    <span class="story-meta-by" itemprop="author" itemscope itemtype="https://schema.org/Person">
                        By <strong itemprop="name"><?php echo htmlspecialchars($s['name'] ?? 'Guest', ENT_QUOTES, 'UTF-8'); ?></strong>
                    </span>
                    <?php if (!empty($s['destination'])): ?>
                        <span class="dest-badge">📍 <?php echo htmlspecialchars($s['destination'], ENT_QUOTES, 'UTF-8'); ?></span>
                    <?php endif; ?>
                    <span class="trip-badge"><?php echo $tripType; ?></span>
                </div>

                <div class="story-body" id="<?php echo $storyEl; ?>">
                    <div itemprop="reviewBody">
                        <?php echo nl2br(htmlspecialchars($s['story'] ?? '', ENT_QUOTES, 'UTF-8')); ?>
                    </div>
                </div>

                <?php $storyLen = strlen($s['story'] ?? ''); if ($storyLen > 250): ?>
                    <button class="story-expand-btn" id="<?php echo $btnEl; ?>"
                            onclick="expandStory('<?php echo $storyEl; ?>','<?php echo $btnEl; ?>')">
                        Read full story ↓
                    </button>
                <?php endif; ?>

                <?php if (!empty($s['created_at'])): ?>
                    <p class="story-date">
                        <time itemprop="datePublished" datetime="<?php echo htmlspecialchars($s['created_at'], ENT_QUOTES, 'UTF-8'); ?>">
                            Published <?php echo date('F j, Y', strtotime($s['created_at'])); ?>
                        </time>
                    </p>
                <?php endif; ?>
            </article>
            <?php endforeach; ?>

            <!-- SEO keyword block -->
            <div class="seo-info-block">
                <h3>Why Share Your Travel Story on Bhuraro?</h3>
                <p>
                    Your travel experience — whether it's a solo backpacking adventure in Europe, a family holiday package in Singapore,
                    a Bali honeymoon, an adventure tour in Nepal, or a budget travel tip you discovered in Thailand — helps thousands
                    of other travellers make better decisions. Real travel stories are the most trusted form of travel research,
                    ranked highly by Google for searches like "travel stories", "travel reviews", "best destinations to visit" and
                    "budget travel tips". By sharing your story on Bhuraro, you contribute to our community's authority as a
                    travel blog that genuinely serves travellers. Every review also adds to our aggregate rating, which appears
                    directly in Google search results — benefiting the entire Bhuraro community.
                </p>
            </div>
        <?php endif; ?>
    </section>

</div>

<script>
// Character counter
function updateCounter(ta) {
    var counter = document.getElementById('storyCounter');
    var len = ta.value.length;
    if (len >= 40) {
        counter.textContent = len + ' characters ✓';
        counter.className = 'char-counter ready';
    } else {
        counter.textContent = len + ' / 40 minimum';
        counter.className = 'char-counter';
    }
}

// Expand story
function expandStory(bodyId, btnId) {
    var body = document.getElementById(bodyId);
    var btn  = document.getElementById(btnId);
    if (body.classList.contains('expanded')) {
        body.classList.remove('expanded');
        btn.textContent = 'Read full story ↓';
    } else {
        body.classList.add('expanded');
        btn.textContent = 'Show less ↑';
    }
}

// Star rating hover effect
(function() {
    var stars = document.querySelectorAll('.rating-option label');
    var inputs = document.querySelectorAll('.rating-option input');
    stars.forEach(function(star, idx) {
        star.addEventListener('mouseenter', function() {
            stars.forEach(function(s, i) {
                s.style.filter = i <= idx ? 'none' : 'grayscale(1) opacity(.4)';
                s.style.color = i <= idx ? '#f59e0b' : '#cbd5e1';
                s.style.transform = i === idx ? 'scale(1.2)' : '';
            });
        });
    });
    document.getElementById('starRating').addEventListener('mouseleave', function() {
        var checkedIdx = -1;
        inputs.forEach(function(inp, i) { if(inp.checked) checkedIdx = i; });
        stars.forEach(function(s, i) { 
            s.style.filter = ''; 
            s.style.transform = ''; 
            s.style.color = (i <= checkedIdx) ? '#f59e0b' : '#cbd5e1';
        });
    });
})();
</script>

<?php include 'includes/footer.php'; ?>
