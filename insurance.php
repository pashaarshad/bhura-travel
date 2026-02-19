<?php
$pageTitle = "Travel Insurance — Compare & Protect Your Trip";
include 'includes/header.php';

$insuranceProviders = [
    [
        'name' => 'Cover-More',
        'desc' => 'New Zealand\'s leading travel insurer. Comprehensive plans covering medical, cancellation, luggage, and more.',
        'url' => '#',
        'badge' => 'NZ #1',
        'icon' => '🛡️'
    ],
    [
        'name' => 'Southern Cross',
        'desc' => 'Trusted by Kiwis for over 50 years. Single-trip and annual multi-trip plans with 24/7 emergency assistance.',
        'url' => '#',
        'badge' => 'Trusted',
        'icon' => '🏥'
    ],
    [
        'name' => 'World Nomads',
        'desc' => 'Insurance designed for adventurous travellers. Covers 200+ activities including hiking, diving, and skiing.',
        'url' => '#',
        'badge' => 'Adventure',
        'icon' => '🎒'
    ],
    [
        'name' => 'Allianz Travel',
        'desc' => 'Global insurance giant with comprehensive travel protection. Pre-existing conditions covered on select plans.',
        'url' => '#',
        'badge' => 'Global',
        'icon' => '🌐'
    ]
];
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <h1>Travel Insurance</h1>
        <p>Compare travel insurance plans from NZ's top providers. Protect your trip from the unexpected.</p>
    </div>
</section>

<!-- Insurance Providers -->
<section style="background: var(--color-bg-light);">
    <div class="container">
        <div class="providers-grid">
            <?php foreach ($insuranceProviders as $link): ?>
            <a href="<?php echo $link['url']; ?>" target="_blank" rel="noopener" class="provider-card">
                <span class="provider-icon"><?php echo $link['icon']; ?></span>
                <span class="provider-badge"><?php echo $link['badge']; ?></span>
                <h3 class="provider-name"><?php echo $link['name']; ?></h3>
                <p class="provider-desc"><?php echo $link['desc']; ?></p>
                <span class="provider-link">Get Quote →</span>
            </a>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- What's Covered Section -->
<section class="why-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">What Does Travel Insurance Cover?</h2>
            <p class="section-subtitle" style="margin: 0 auto;">Standard coverage includes these key protections. Plans vary by provider.</p>
        </div>
        <div class="why-grid">
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                </div>
                <h3 class="why-title">Medical Emergency</h3>
                <p class="why-desc">Overseas medical treatment, hospital stays, and emergency evacuation.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
                </div>
                <h3 class="why-title">Luggage & Belongings</h3>
                <p class="why-desc">Lost, stolen, or damaged luggage and personal items during your trip.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                </div>
                <h3 class="why-title">Trip Cancellation</h3>
                <p class="why-desc">Reimbursement for pre-paid, non-refundable trip costs if you can't travel.</p>
            </div>
            <div class="why-card">
                <div class="why-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                </div>
                <h3 class="why-title">Travel Delays</h3>
                <p class="why-desc">Additional accommodation and meals when flights are significantly delayed.</p>
            </div>
        </div>
    </div>
</section>

<!-- FAQ -->
<section class="faq-section">
    <div class="container">
        <div class="section-header" style="text-align: center;">
            <h2 class="section-title">Insurance FAQ</h2>
        </div>
        <div class="faq-grid">
            <div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Do I really need travel insurance?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Yes. Medical costs overseas can be extremely expensive. Even a minor injury in the US could cost tens of thousands of dollars. Travel insurance provides essential financial protection.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>When should I buy travel insurance?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Buy it as soon as you book your trip. This ensures you're covered for cancellations from the moment you book, not just from when you depart.</div>
                </div>
            </div>
            <div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>Are adventure activities covered?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">It depends on the plan. Some providers like World Nomads cover 200+ adventure activities. Always check the policy details for your specific activities.</div>
                </div>
                <div class="faq-item">
                    <button class="faq-trigger" onclick="toggleFaq(this)">
                        <span>What about pre-existing conditions?</span>
                        <span class="faq-icon">▼</span>
                    </button>
                    <div class="faq-answer">Some insurers offer cover for pre-existing conditions, often for an additional premium. Always declare all pre-existing conditions when applying.</div>
                </div>
            </div>
        </div>
    </div>
</section>

<script>
function toggleFaq(btn) {
    const answer = btn.nextElementSibling;
    const icon = btn.querySelector('.faq-icon');
    const isOpen = answer.classList.contains('show');
    document.querySelectorAll('.faq-answer').forEach(a => a.classList.remove('show'));
    document.querySelectorAll('.faq-icon').forEach(i => i.style.transform = 'rotate(0deg)');
    if (!isOpen) {
        answer.classList.add('show');
        icon.style.transform = 'rotate(180deg)';
    }
}
</script>

<?php include 'includes/footer.php'; ?>
