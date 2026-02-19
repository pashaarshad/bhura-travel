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
            <div class="tour-card" style="background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border-light); transition: var(--transition); display: flex; flex-direction: column;">
                <div class="tour-img" style="height: 200px; background: linear-gradient(135deg, var(--color-accent), var(--color-primary)); display: flex; align-items: center; justify-content: center; color: white;">
                     <!-- Placeholder for image -->
                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 64px; height: 64px; opacity: 0.5;"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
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
            <div class="tour-card" style="background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border-light); transition: var(--transition); display: flex; flex-direction: column;">
                <div class="tour-img" style="height: 200px; background: linear-gradient(135deg, var(--color-primary), var(--color-primary-dark)); display: flex; align-items: center; justify-content: center; color: white;">
                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 64px; height: 64px; opacity: 0.5;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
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
            <div class="tour-card" style="background: white; border-radius: var(--radius-md); overflow: hidden; border: 1px solid var(--color-border-light); transition: var(--transition); display: flex; flex-direction: column;">
                <div class="tour-img" style="height: 200px; background: linear-gradient(135deg, var(--color-primary-light), var(--color-accent)); display: flex; align-items: center; justify-content: center; color: white;">
                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="width: 64px; height: 64px; opacity: 0.5;"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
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
