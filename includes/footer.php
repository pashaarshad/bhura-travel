<!-- Footer -->
<footer class="footer">
    <div class="footer-top">
        <div class="container">
            <div class="footer-grid">
                <!-- Brand Column -->
                <div class="footer-brand">
                    <a href="index.php" class="footer-logo">
                        <img src="assets/images/logo_with_png.png" alt="Bhuraro Logo" style="height: 48px; width: auto;">
                    </a>
                    <p class="footer-tagline">One Search. All Travel.<br>Compare 500+ airlines & 2M+ properties. Transparent pricing. Smart AI filtering.</p>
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
                        <li><a href="hotels.php">Hotels</a></li>
                        <li><a href="cars.php">Car Hire</a></li>
                        <li><a href="tours.php">Tours</a></li>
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
                <p class="footer-disclaimer">Prices shown are estimates and may vary. Bhuraro is a travel comparison platform — bookings are completed with our partners.</p>
            </div>
        </div>
    </div>
</footer>

<!-- Search Results Modal -->
<div class="k-modal-overlay" id="flightResultsModal">
    <div class="k-modal">
        <div class="k-modal-header">
            <h2 class="k-modal-title">International Flight Deals</h2>
            <button class="k-modal-close" onclick="closeFlightModal()">&times;</button>
        </div>
        <div class="k-modal-body" id="flightResultsBody">
            <!-- Results will be injected here -->
            <div class="k-loading">
                <div class="k-spinner"></div>
                <p class="k-loading-text">Searching for best international deals...</p>
            </div>
        </div>
    </div>
</div>

<script src="assets/js/main.js"></script>
<?php if(isset($extraJS)) echo $extraJS; ?>
</body>
</html>
