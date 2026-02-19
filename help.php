<?php
$pageTitle = "Help Center";
include 'includes/header.php';
?>

<div class="help-page">
    <section class="help-hero">
        <div class="container">
            <h1>How can we help?</h1>
            <div class="help-search">
                <input type="text" placeholder="Search for help articles...">
                <button>🔍</button>
            </div>
            <div class="help-tabs">
                <button class="help-tab-btn active">✈️ Flights</button>
                <button class="help-tab-btn">🏨 Hotels</button>
                <button class="help-tab-btn">🚗 Car Hire</button>
                <button class="help-tab-btn">🗼 Tours</button>
                <button class="help-tab-btn">🛡️ Insurance</button>
            </div>
        </div>
    </section>

    <main class="help-main">
        <div class="container">
            <div class="help-banner">
                <span>📋 Got a question about a booking?</span>
            </div>

            <h2 class="section-title">Browse topics</h2>
            <div class="help-grid">
                <?php
                $topics = [
                    ['id' => 'searching', 'title' => 'Searching', 'icon' => '🔍'],
                    ['id' => 'prices', 'title' => 'Prices', 'icon' => '💰'],
                    ['id' => 'bookings', 'title' => 'Bookings', 'icon' => '📅'],
                    ['id' => 'travelling', 'title' => 'Travelling', 'icon' => '🌍'],
                    ['id' => 'about', 'title' => 'About', 'icon' => 'ℹ️'],
                    ['id' => 'privacy', 'title' => 'Privacy', 'icon' => '🛡️']
                ];
                foreach ($topics as $t) {
                    echo '
                    <div class="help-card" onclick="toggleTopic(\''.$t['id'].'\')">
                        <span class="help-icon">'.$t['icon'].'</span>
                        <h3>'.$t['title'].'</h3>
                        <span>Learn more →</span>
                    </div>';
                }
                ?>
            </div>

            <div id="faq-section" class="faq-section" style="display:none;">
                <h2 id="topic-title">Topic</h2>
                <div id="faq-list"></div>
                <button onclick="hideFaq()" class="back-btn">← Back to topics</button>
            </div>
        </div>
    </main>
</div>

<script>
    const faqData = {
        searching: [
            { q: 'How do I search for flights?', a: 'Simply enter your departure city, destination, and dates on our homepage.' },
            { q: 'Can I search for one-way flights?', a: 'Yes, just select the one-way option in the search widget.' }
        ],
        prices: [
            { q: 'Why do prices change?', a: 'Prices are dynamic and depend on airline availability and demand.' }
        ],
        bookings: [
            { q: 'How do I get my e-ticket?', a: 'Your e-ticket is sent to your email immediately after booking.' }
        ],
        travelling: [
            { q: 'What documents do I need?', a: 'You typically need a valid passport and, in some cases, a visa.' }
        ],
        about: [
            { q: 'What is bhuraro.com?', a: 'We are a travel meta-search engine helping you find the best deals.' }
        ],
        privacy: [
            { q: 'Is my data safe?', a: 'We use industry-standard encryption to protect your information.' }
        ]
    };

    function toggleTopic(id) {
        document.querySelector('.help-grid').style.display = 'none';
        document.getElementById('faq-section').style.display = 'block';
        document.getElementById('topic-title').innerText = id.charAt(0).toUpperCase() + id.slice(1);
        
        const list = document.getElementById('faq-list');
        list.innerHTML = faqData[id].map(item => `
            <div class="faq-item">
                <div class="faq-question" onclick="this.nextElementSibling.classList.toggle('show')">
                    ${item.q} <span>▼</span>
                </div>
                <div class="faq-answer">${item.a}</div>
            </div>
        `).join('');
    }

    function hideFaq() {
        document.querySelector('.help-grid').style.display = 'grid';
        document.getElementById('faq-section').style.display = 'none';
        document.querySelector('.section-title').style.display = 'block';
    }

    function toggleTopic(id) {
        document.querySelector('.help-grid').style.display = 'none';
        document.querySelector('.section-title').style.display = 'none';
        document.getElementById('faq-section').style.display = 'block';
        document.getElementById('topic-title').innerText = id.charAt(0).toUpperCase() + id.slice(1);
        
        const list = document.getElementById('faq-list');
        list.innerHTML = faqData[id].map(item => `
            <div class="faq-item">
                <div class="faq-question" onclick="this.nextElementSibling.classList.toggle('show')">
                    ${item.q} <span>▼</span>
                </div>
                <div class="faq-answer">${item.a}</div>
            </div>
        `).join('');
    }
</script>

<style>
.help-contact { margin-top: 80px; padding: 60px; background: #f8fafc; border-radius: 16px; text-align: center; }
.help-contact h3 { font-size: 28px; margin-bottom: 8px; color: #05203c; }
.help-contact p { color: #64748b; margin-bottom: 32px; font-size: 18px; }
.contact-btn { background: #0770e3; color: white; padding: 16px 40px; border-radius: 8px; font-weight: 700; text-decoration: none; display: inline-block; transition: 0.2s; }
.contact-btn:hover { background: #005bb5; transform: scale(1.05); }
</style>

<div class="container">
    <div class="help-contact">
        <h3>Still need help?</h3>
        <p>If you couldn't find the answer you're looking for, please contact our support team.</p>
        <a href="mailto:support@bhuraro.com" class="contact-btn">Contact Us</a>
    </div>
</div>


<?php include 'includes/footer.php'; ?>
