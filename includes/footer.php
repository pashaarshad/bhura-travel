<!-- Footer -->
<footer class="footer">
    <div class="footer-top">
        <div class="container">
            <div class="footer-grid">
                <!-- Brand Column -->
                <div class="footer-brand">
                    <a href="index.php" class="footer-logo">
                        <img src="assets/images/logo_with_png.png" alt="Bhuraro Logo" style="height: 72px; width: auto;">
                    </a>
                    <p class="footer-tagline">Bhuraro | Cheap Flights from Bhuraro<br>Compare top airlines & grab the best deals today. Transparent pricing. Smart AI filtering.</p>
                    <div class="footer-social">
                        <a href="#" aria-label="Facebook" class="footer-social-link">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                        </a>
                        <a href="#" aria-label="Instagram" class="footer-social-link">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
                        </a>
                        <a href="#" aria-label="LinkedIn" class="footer-social-link">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                        </a>
                        <a href="#" aria-label="Twitter / X" class="footer-social-link">
                            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        </a>
                    </div>
                </div>

                <!-- Travel Services -->
                <div class="footer-column">
                    <h4 class="footer-column-title">Travel</h4>
                    <ul class="footer-links">
                        <li><a href="index.php">Flights</a></li>
                        <!-- <li><a href="hotels.php">Hotels</a></li> -->
                        <li><a href="cars.php">Car Hire</a></li>
                        <li><a href="tours.php">Tours</a></li>
                        <li><a href="blog.php">Travel Blog & Guides</a></li>
                        <li><a href="articles.php">Articles & Tips</a></li>
                        <li><a href="travel-stories.php">Travel Stories & Reviews</a></li>
                        <li><a href="packages.php">Packages</a></li>
                        <li><a href="insurance.php">Insurance</a></li>
                    </ul>
                </div>

                <!-- Company -->
                <div class="footer-column">
                    <h4 class="footer-column-title">Company</h4>
                    <ul class="footer-links">
                        <li><a href="about.php">About Us</a></li>
                        <li><a href="help.php">Help Center</a></li>
                        <li><a href="affiliates.php">Affiliates</a></li>
                    </ul>
                </div>

                <!-- Legal -->
                <div class="footer-column">
                    <h4 class="footer-column-title">Legal</h4>
                    <ul class="footer-links">
                        <li><a href="privacy.php">Privacy Policy</a></li>
                        <li><a href="terms.php">Terms of Service</a></li>
                    </ul>
                </div>

                <!-- Contact -->
                <div class="footer-column">
                    <h4 class="footer-column-title">Contact</h4>
                    <ul class="footer-links">
                        <li><a href="mailto:support@bhuraro.com">support@bhuraro.com</a></li>
                        <li><a href="https://bhuraro.com" target="_blank">bhuraro.com</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <div class="footer-bottom">
        <div class="container">
            <div class="footer-bottom-inner">
                <p class="footer-copyright">&copy; <?php echo date('Y'); ?> Bhuraro. All rights reserved.</p>
                <p class="footer-disclaimer">Bhuraro is a travel comparison platform — bookings are completed with our partners. Prices are estimates and may vary. | <a href="privacy.php" style="color: #ccc; text-decoration: underline;">Privacy</a> · <a href="terms.php" style="color: #ccc; text-decoration: underline;">Terms</a></p>
            </div>
        </div>
    </div>
</footer>



<!-- AI Chatbot UI -->
<div class="chatbot-container">
    <button class="chatbot-toggle" id="chat-toggle" title="Chat with Bhuraro AI">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    </button>
    <div class="chatbot-window" id="chat-window">
        <div class="chatbot-header">
            <div class="chatbot-header-info">
                <div class="chatbot-avatar">
                    <img src="assets/images/logo_with_png.png" alt="Logo">
                </div>
                <div>
                    <h3 class="chatbot-title">Bhuraro AI Assistant</h3>
                    <span class="chatbot-status">Online • Smart Travel Expert</span>
                </div>
            </div>
            <button class="chatbot-close" id="chat-close">&times;</button>
        </div>
        <div class="chatbot-messages" id="chat-messages">
            <!-- Messages will be injected here -->
        </div>
        <form class="chatbot-input-area" id="chat-form">
            <input type="text" class="chatbot-input" id="chat-input" placeholder="Ask about flights, hotels, or prices..." autocomplete="off">
            <button type="submit" class="chatbot-send">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
            </button>
        </form>
    </div>
</div>

<script src="assets/js/main.js?v=<?php echo time(); ?>"></script>
<script src="assets/js/chatbot.js?v=<?php echo time(); ?>"></script>
<link rel="stylesheet" href="assets/css/style.css?v=<?php echo time(); ?>">
<?php if(isset($extraJS)) echo $extraJS; ?>
</body>
</html>
