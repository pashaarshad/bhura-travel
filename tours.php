<?php
$pageTitle = "Tours";
require_once 'includes/header.php';

// Read affiliate data
$jsonData = file_get_contents('data/affiliate_links.json');
$links = json_decode($jsonData, true);

// Combine destinations and styles for the tours page
$tours = array_merge($links['destinations'], $links['styles']);
// Add Deals as well? User asked for "tools" [tours], usually deals are good here too.
// Let's keep them separate sections to be organized.
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <h1>Discover Amazing Tours</h1>
        <p>Explore the world with our curated selection of top-rated tours and adventures.</p>
    </div>
</section>

<!-- Tours Grid -->
<section class="tours-section" style="padding: 64px 0; background: var(--color-bg-light);">
    <div class="container">
        
        <!-- Weekly Deals & Offers -->
        <h2 class="section-title" style="margin-bottom: 32px;">Special Offers</h2>
        <div class="tours-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($links['deals'] as $deal): ?>
            <?php $keyword = urlencode(strtolower(str_replace(' ', ',', $deal['name']))); ?>
            <div class="tour-card" style="background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border-light); transition: var(--transition); display: flex; flex-direction: column;">
                <div class="tour-img-wrap" style="height: 200px; overflow: hidden;">
                    <img src="https://loremflickr.com/800/600/travel,<?php echo $keyword; ?>/all" alt="<?php echo htmlspecialchars($deal['name']); ?>" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;">
                </div>
                <div class="tour-content" style="padding: 24px; flex: 1; display: flex; flex-direction: column;">
                    <h3 style="font-size: 20px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;"><?php echo htmlspecialchars($deal['name']); ?></h3>
                    <p style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 24px; flex: 1;">Exclusive weekly deals and limited time offers.</p>
                    <a href="<?php echo $deal['url']; ?>" target="_blank" class="book-btn">View Details</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

        <div style="height: 64px;"></div>

        <!-- Popular Destinations -->
        <h2 class="section-title" style="margin-bottom: 32px;">Popular Destinations</h2>
        <div class="tours-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($links['destinations'] as $dest): ?>
            <?php $keyword = urlencode(strtolower($dest['name'])); ?>
            <div class="tour-card" style="background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border-light); transition: var(--transition); display: flex; flex-direction: column;">
                <div class="tour-img-wrap" style="height: 200px; overflow: hidden;">
                    <img src="https://loremflickr.com/800/600/<?php echo $keyword; ?>/all" alt="<?php echo htmlspecialchars($dest['name']); ?>" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;">
                </div>
                <div class="tour-content" style="padding: 24px; flex: 1; display: flex; flex-direction: column;">
                    <h3 style="font-size: 20px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;"><?php echo htmlspecialchars($dest['name']); ?></h3>
                    <p style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 24px; flex: 1;">Explore the best tours in <?php echo htmlspecialchars($dest['name']); ?>.</p>
                    <a href="<?php echo $dest['url']; ?>" target="_blank" class="book-btn">View Details</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>
        
        <div style="height: 64px;"></div>

        <!-- Adventure Styles -->
        <h2 class="section-title" style="margin-bottom: 32px;">Adventure Styles</h2>
        <div class="tours-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($links['styles'] as $style): ?>
            <?php $keyword = urlencode(strtolower(str_replace(' ', ',', $style['name']))); ?>
            <div class="tour-card" style="background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border-light); transition: var(--transition); display: flex; flex-direction: column;">
                <div class="tour-img-wrap" style="height: 200px; overflow: hidden;">
                     <img src="https://loremflickr.com/800/600/<?php echo $keyword; ?>/all" alt="<?php echo htmlspecialchars($style['name']); ?>" style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease;">
                </div>
                <div class="tour-content" style="padding: 24px; flex: 1; display: flex; flex-direction: column;">
                    <h3 style="font-size: 20px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px;"><?php echo htmlspecialchars($style['name']); ?></h3>
                    <p style="font-size: 14px; color: var(--color-text-secondary); margin-bottom: 24px; flex: 1;">Experience unique adventures like <?php echo htmlspecialchars($style['name']); ?>.</p>
                    <a href="<?php echo $style['url']; ?>" target="_blank" class="book-btn">View Details</a>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

    </div>
</section>

<style>
.tour-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 24px rgba(0,0,0,0.1);
    border-color: var(--color-accent);
}
</style>

<?php require_once 'includes/footer.php'; ?>
