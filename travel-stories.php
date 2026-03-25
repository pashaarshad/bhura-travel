<?php
$pageTitle = "Travel Stories & Reviews — Share Your Trip | Bhuraro";
$metaDescription = "Read real travel stories, reviews and experiences from Bhuraro travellers and share your own journey to inspire others.";
$metaKeywords = "travel stories, travel reviews, user generated content, travel agency, budget travel tips, adventure tours, New Zealand travel deals";

$storiesFile = __DIR__ . '/data/user_stories.json';
$errors = [];
$success = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name = trim($_POST['name'] ?? '');
    $destination = trim($_POST['destination'] ?? '');
    $title = trim($_POST['title'] ?? '');
    $story = trim($_POST['story'] ?? '');
    $rating = isset($_POST['rating']) ? (int) $_POST['rating'] : 0;

    if ($name === '') {
        $errors[] = 'Please enter your name.';
    }
    if ($destination === '') {
        $errors[] = 'Please add a destination or trip name.';
    }
    if ($title === '') {
        $errors[] = 'Please add a short title for your story.';
    }
    if (strlen($story) < 40) {
        $errors[] = 'Your travel story is a bit short. Please share at least a few sentences (40+ characters).';
    }
    if ($rating < 1 || $rating > 5) {
        $rating = 5; // reasonable default
    }

    if (!$errors) {
        $existing = [];
        if (file_exists($storiesFile)) {
            $json = file_get_contents($storiesFile);
            $decoded = json_decode($json, true);
            if (is_array($decoded)) {
                $existing = $decoded;
            }
        }

        $newStory = [
            'id' => 'story-' . uniqid(),
            'name' => $name,
            'destination' => $destination,
            'title' => $title,
            'story' => $story,
            'rating' => $rating,
            'created_at' => date(DATE_ATOM)
        ];

        $existing[] = $newStory;
        file_put_contents($storiesFile, json_encode($existing, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE), LOCK_EX);
        $success = true;
    }
}

$stories = [];
if (file_exists($storiesFile)) {
    $json = file_get_contents($storiesFile);
    $decoded = json_decode($json, true);
    if (is_array($decoded)) {
        // Newest first
        usort($decoded, function ($a, $b) {
            return strtotime($b['created_at'] ?? 'now') <=> strtotime($a['created_at'] ?? 'now');
        });
        $stories = $decoded;
    }
}

include 'includes/header.php';
?>

<section class="kayak-hero" style="padding: 72px 0 32px; background:#020b1c; color:#fff;">
    <div class="container kayak-container">
        <div class="kayak-search-col">
            <h1 class="kayak-headline">Real Travel Stories & Reviews</h1>
            <p style="margin-top:12px; max-width:560px; color:#d0e7ff;">
                Discover user-generated travel stories from the Bhuraro community. Read how other
                travellers booked cheap flights, hotel deals and adventure tours, then share your
                own experience to help others plan unforgettable trips.
            </p>
        </div>
    </div>
</section>

<div class="container" style="padding: 48px 0 72px; display:grid; grid-template-columns: minmax(0,2fr) minmax(0,3fr); gap:40px; align-items:flex-start;">
    <div>
        <h2 style="font-size:22px;font-weight:700;margin-bottom:12px;color:#111;">Share your travel experience</h2>
        <p style="font-size:14px;color:#4b5563;margin-bottom:18px;">
            Honest stories and detailed reviews help other travellers choose the right destination,
            tour packages and airport transfers. Tell us what went well, what you would change, and
            any budget travel tips you discovered along the way.
        </p>

        <?php if ($success): ?>
            <div style="margin-bottom:16px;padding:12px 14px;border-radius:10px;background:#ecfdf3;color:#166534;font-size:14px;">Thank you! Your travel story has been submitted.</div>
        <?php endif; ?>
        <?php if ($errors): ?>
            <div style="margin-bottom:16px;padding:12px 14px;border-radius:10px;background:#fef2f2;color:#b91c1c;font-size:14px;">
                <ul style="margin:0;padding-left:18px;">
                    <?php foreach ($errors as $err): ?>
                        <li><?php echo htmlspecialchars($err, ENT_QUOTES, 'UTF-8'); ?></li>
                    <?php endforeach; ?>
                </ul>
            </div>
        <?php endif; ?>

        <form method="post" action="travel-stories.php" style="display:grid;gap:12px;">
            <div>
                <label for="name" style="display:block;font-size:14px;font-weight:600;margin-bottom:4px;">Name</label>
                <input type="text" id="name" name="name" required style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #d1d5db;" value="<?php echo isset($name) ? htmlspecialchars($name, ENT_QUOTES, 'UTF-8') : ''; ?>">
            </div>
            <div>
                <label for="destination" style="display:block;font-size:14px;font-weight:600;margin-bottom:4px;">Destination / Trip</label>
                <input type="text" id="destination" name="destination" required placeholder="e.g. New Zealand road trip, Bali honeymoon" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #d1d5db;" value="<?php echo isset($destination) ? htmlspecialchars($destination, ENT_QUOTES, 'UTF-8') : ''; ?>">
            </div>
            <div>
                <label for="title" style="display:block;font-size:14px;font-weight:600;margin-bottom:4px;">Story title</label>
                <input type="text" id="title" name="title" required placeholder="Give your travel story a catchy title" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #d1d5db;" value="<?php echo isset($title) ? htmlspecialchars($title, ENT_QUOTES, 'UTF-8') : ''; ?>">
            </div>
            <div>
                <label for="story" style="display:block;font-size:14px;font-weight:600;margin-bottom:4px;">Your story</label>
                <textarea id="story" name="story" rows="6" required placeholder="Describe your flights, hotels, tours and favourite moments..." style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #d1d5db;resize:vertical;"><?php echo isset($story) ? htmlspecialchars($story, ENT_QUOTES, 'UTF-8') : ''; ?></textarea>
            </div>
            <div>
                <label style="display:block;font-size:14px;font-weight:600;margin-bottom:4px;">Overall rating</label>
                <select name="rating" style="width:140px;padding:8px 10px;border-radius:10px;border:1px solid #d1d5db;">
                    <?php for ($i = 5; $i >= 1; $i--): ?>
                        <option value="<?php echo $i; ?>" <?php echo (isset($rating) && (int)$rating === $i) ? 'selected' : ''; ?>><?php echo $i; ?> star<?php echo $i > 1 ? 's' : ''; ?></option>
                    <?php endfor; ?>
                </select>
            </div>
            <button type="submit" class="btn-primary" style="margin-top:6px;width:max-content;padding:10px 18px;border-radius:999px;background:#0b84ff;color:#fff;font-weight:600;border:none;cursor:pointer;">Submit travel story</button>
        </form>
    </div>

    <div>
        <h2 style="font-size:22px;font-weight:700;margin-bottom:12px;color:#111;">Latest community stories</h2>
        <?php if (!$stories): ?>
            <p style="font-size:14px;color:#4b5563;">Be the first to share a travel story about your favourite destination, tour package or airport transfer experience.</p>
        <?php else: ?>
            <div style="display:grid;gap:16px;">
                <?php foreach ($stories as $s): ?>
                    <article style="border-radius:16px;border:1px solid #e5e7eb;padding:16px 18px;background:#fff;">
                        <h3 style="font-size:17px;font-weight:700;margin-bottom:4px;color:#111;">
                            <?php echo htmlspecialchars($s['title'] ?? 'Travel story', ENT_QUOTES, 'UTF-8'); ?>
                        </h3>
                        <p style="font-size:13px;color:#6b7280;margin-bottom:6px;">
                            By <?php echo htmlspecialchars($s['name'] ?? 'Guest', ENT_QUOTES, 'UTF-8'); ?>
                            <?php if (!empty($s['destination'])): ?>
                                · <?php echo htmlspecialchars($s['destination'], ENT_QUOTES, 'UTF-8'); ?>
                            <?php endif; ?>
                            <?php if (!empty($s['created_at'])): ?>
                                · <?php echo date('F j, Y', strtotime($s['created_at'])); ?>
                            <?php endif; ?>
                        </p>
                        <?php if (!empty($s['rating'])): ?>
                            <p style="font-size:13px;color:#f59e0b;margin-bottom:6px;">
                                <?php echo str_repeat('★', (int)$s['rating']); ?><?php echo str_repeat('☆', 5 - (int)$s['rating']); ?>
                            </p>
                        <?php endif; ?>
                        <p style="font-size:14px;color:#374151;margin-bottom:0;">
                            <?php
                            $fullStory = $s['story'] ?? '';
                            $preview = strlen($fullStory) > 600 ? substr($fullStory, 0, 600) . '…' : $fullStory;
                            echo nl2br(htmlspecialchars($preview, ENT_QUOTES, 'UTF-8'));
                            ?>
                        </p>
                    </article>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
</div>

<?php include 'includes/footer.php'; ?>
