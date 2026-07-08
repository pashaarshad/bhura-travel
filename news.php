<?php
$pageTitle = 'Latest Aviation & Flight News | Bhuraro';
$metaDescription = 'Read the latest aviation news, flight updates, airline reviews, and travel industry insights from Bhuraro. Stay informed before you fly.';
$metaKeywords = 'aviation news, flight news, airline reviews, travel news, flight safety, airline updates';
$metaRobots = 'index,follow';

require_once 'includes/config.php';

// Load news data
$newsFile = __DIR__ . '/data/news.json';
$newsData = [];
if (file_exists($newsFile)) {
    $newsData = json_decode(file_get_contents($newsFile), true);
}

// Pagination logic
$itemsPerPage = 15;
$totalItems = count($newsData);
$totalPages = ceil($totalItems / $itemsPerPage);
$currentPage = isset($_GET['page']) ? (int)$_GET['page'] : 1;
if ($currentPage < 1) $currentPage = 1;
if ($currentPage > $totalPages && $totalPages > 0) $currentPage = $totalPages;

$offset = ($currentPage - 1) * $itemsPerPage;
$currentNewsData = array_slice($newsData, $offset, $itemsPerPage);

// Prepare JSON-LD for the latest news
$schemaNews = [];
foreach ($currentNewsData as $index => $article) {
    if ($index > 4) break; // Limit schema to top 5 articles
    $schemaNews[] = [
        "@context" => "https://schema.org",
        "@type" => "NewsArticle",
        "headline" => $article['title'],
        "image" => [
            $article['image_url']
        ],
        "datePublished" => $article['date'] . "T08:00:00+00:00",
        "dateModified" => $article['date'] . "T08:00:00+00:00",
        "author" => [
            [
                "@type" => "Person",
                "name" => $article['author']
            ]
        ]
    ];
}

$extraCSS = '
<style>
.news-hero {
    background: linear-gradient(135deg, #0B3C5D 0%, #1D2731 100%);
    padding: 100px 0 60px;
    text-align: center;
    color: white;
}
.news-hero h1 {
    font-size: 42px;
    font-weight: 800;
    margin-bottom: 20px;
}
.news-hero p {
    font-size: 18px;
    color: #A0AEC0;
    max-width: 600px;
    margin: 0 auto;
}
.news-container {
    max-width: 1200px;
    margin: 60px auto;
    padding: 0 20px;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 40px;
}
.news-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    display: flex;
    flex-direction: column;
}
.news-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.12);
}
.news-image {
    width: 100%;
    height: 240px;
    object-fit: cover;
}
.news-content {
    padding: 25px;
    flex-grow: 1;
    display: flex;
    flex-direction: column;
}
.news-category {
    display: inline-block;
    background: rgba(0, 188, 212, 0.1);
    color: #00BCD4;
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 700;
    margin-bottom: 15px;
    align-self: flex-start;
}
.news-title {
    font-size: 20px;
    font-weight: 700;
    color: #0B3C5D;
    margin-bottom: 15px;
    line-height: 1.4;
}
.news-excerpt {
    color: #64748B;
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 20px;
    flex-grow: 1;
}
.news-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px solid #F1F5F9;
    padding-top: 15px;
    font-size: 13px;
    color: #94A3B8;
}
.news-author {
    font-weight: 600;
    color: #475569;
}
.pagination {
    grid-column: 1 / -1;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 30px;
}
.pagination a {
    padding: 8px 16px;
    background: #fff;
    border: 1px solid #CBD5E1;
    border-radius: 8px;
    color: #0B3C5D;
    text-decoration: none;
    font-weight: 600;
    transition: 0.3s;
}
.pagination a:hover, .pagination a.active {
    background: #00BCD4;
    color: white;
    border-color: #00BCD4;
}
</style>
';

// Inject schema payload into <head>
if (!empty($schemaNews)) {
    $extraCSS .= '<script type="application/ld+json">' . json_encode($schemaNews, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES) . '</script>';
}

include 'includes/header.php';
?>

<div class="news-hero">
    <div class="container">
        <h1>Aviation & Travel News</h1>
        <p>Stay updated with the latest airline insights, flight routes, and safety advisories from around the globe.</p>
    </div>
</div>

<div class="news-container">
    <?php if (!empty($currentNewsData)): ?>
        <?php foreach ($currentNewsData as $article): ?>
            <article class="news-card">
                <img src="<?php echo htmlspecialchars($article['image_url']); ?>" alt="<?php echo htmlspecialchars($article['title']); ?>" class="news-image" loading="lazy">
                <div class="news-content">
                    <span class="news-category"><?php echo htmlspecialchars($article['category']); ?></span>
                    <h2 class="news-title"><?php echo htmlspecialchars($article['title']); ?></h2>
                    <p class="news-excerpt"><?php echo htmlspecialchars($article['content']); ?></p>
                    <div class="news-meta">
                        <span class="news-author"><?php echo htmlspecialchars($article['author']); ?></span>
                        <span class="news-date"><?php echo date('M d, Y', strtotime($article['date'])); ?></span>
                    </div>
                </div>
            </article>
        <?php endforeach; ?>
        
        <?php if ($totalPages > 1): ?>
        <div class="pagination">
            <?php if ($currentPage > 1): ?>
                <a href="?page=<?php echo $currentPage - 1; ?>">&laquo; Prev</a>
            <?php endif; ?>
            
            <?php 
            $startPage = max(1, $currentPage - 2);
            $endPage = min($totalPages, $currentPage + 2);
            for ($i = $startPage; $i <= $endPage; $i++): 
            ?>
                <a href="?page=<?php echo $i; ?>" class="<?php echo $i === $currentPage ? 'active' : ''; ?>"><?php echo $i; ?></a>
            <?php endfor; ?>

            <?php if ($currentPage < $totalPages): ?>
                <a href="?page=<?php echo $currentPage + 1; ?>">Next &raquo;</a>
            <?php endif; ?>
        </div>
        <?php endif; ?>
        
    <?php else: ?>
        <p style="text-align:center; grid-column: 1/-1; padding: 40px; color:#64748B;">No news articles available at the moment. Please check back later.</p>
    <?php endif; ?>
</div>

<?php include 'includes/footer.php'; ?>
