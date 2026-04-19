<style>
/* FORCED FOOTER STYLES - DO NOT REMOVE */
.footer {
  background: #051c2c !important;
  color: #dcefff !important;
  font-family: Arial, sans-serif !important;
  padding: 0 !important;
  margin: 0 !important;
  clear: both !important;
}

.footer-top {
  display: grid !important;
  grid-template-columns: 2fr 1fr 1fr 1fr !important;
  gap: 40px !important;
  padding: 60px 80px !important;
  border-bottom: 1px solid rgba(255,255,255,0.1) !important;
  max-width: 1300px !important;
  margin: 0 auto !important;
}

.footer-col.logo-col img {
  height: 60px !important;
  width: auto !important;
  margin-bottom: 15px !important;
  display: block !important;
}

.footer-col p {
  margin: 8px 0 !important;
  color: #a8c7d9 !important;
  font-size: 15px !important;
  line-height: 1.5 !important;
}

.footer-col h3 {
  margin-top: 0 !important;
  margin-bottom: 25px !important;
  color: #7fd1ff !important;
  font-size: 18px !important;
  font-weight: bold !important;
}

.footer-col ul {
  list-style: none !important;
  padding: 0 !important;
  margin: 0 !important;
}

.footer-col ul li {
  margin-bottom: 12px !important;
  list-style: none !important;
  padding: 0 !important;
}

.footer-col ul li a {
  text-decoration: none !important;
  color: #cfefff !important;
  transition: 0.3s !important;
  font-size: 15px !important;
}

.footer-col ul li a:hover {
  color: #00c3ff !important;
}

.socials {
  display: flex !important;
  gap: 12px !important;
  margin-top: 20px !important;
}

.socials a {
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  width: 40px !important;
  height: 40px !important;
  background: #0f3d55 !important;
  border-radius: 6px !important;
  color: white !important;
  text-decoration: none !important;
  transition: 0.3s !important;
  font-weight: bold !important;
}

.socials a:hover {
  background: #00c3ff !important;
  transform: translateY(-3px) !important;
}

.footer-bottom {
  display: flex !important;
  justify-content: space-between !important;
  align-items: center !important;
  padding: 30px 80px !important;
  font-size: 14px !important;
  color: #a8c7d9 !important;
  background: #03141f !important;
  max-width: 1300px !important;
  margin: 0 auto !important;
}

.footer-links {
  display: flex !important;
  gap: 25px !important;
}

.footer-links a {
  text-decoration: none !important;
  color: #a8c7d9 !important;
}

.footer-links a:hover {
  color: #00c3ff !important;
}

@media (max-width: 1024px) {
  .footer-top {
    grid-template-columns: 1fr 1fr !important;
    padding: 40px !important;
  }
  .footer-bottom {
    padding: 20px 40px !important;
  }
}

@media (max-width: 600px) {
  .footer-top {
    grid-template-columns: 1fr !important;
    text-align: center !important;
  }
  .socials {
    justify-content: center !important;
  }
  .footer-bottom {
    flex-direction: column !important;
    gap: 15px !important;
    text-align: center !important;
  }
  .footer-links {
    justify-content: center !important;
  }
}
</style>

<!-- Footer -->
<footer class="footer">
  <div class="footer-top">
    
    <!-- Logo + Description -->
    <div class="footer-col logo-col">
      <a href="index.php">
        <img src="assets/images/logo_with_png.png" alt="BHURARO">
      </a>
      <p>Cheap flights from Bhuraro.</p>
      <p>Your ultimate travel agency for cheapest flights.</p>
    </div>

    <!-- Travel -->
    <div class="footer-col">
      <h3>Travel</h3>
      <ul>
        <li><a href="index.php">Flights</a></li>
        <li><a href="cars.php">Car Hire</a></li>
        <li><a href="tours.php">Tours</a></li>
      </ul>
    </div>

    <!-- Company -->
    <div class="footer-col">
      <h3>Company</h3>
      <ul>
        <li><a href="about.php">About Us</a></li>
        <li><a href="help.php">Help Center</a></li>
      </ul>
    </div>

    <!-- Contact -->
    <div class="footer-col">
      <h3>Follow Us</h3>
      <p>📧 support@bhuraro.com</p>
      <p>📞 +1 800 123 4567</p>

      <div class="socials">
        <a href="#" aria-label="Facebook">F</a>
        <a href="#" aria-label="Twitter">T</a>
        <a href="#" aria-label="Instagram">I</a>
        <a href="#" aria-label="LinkedIn">L</a>
      </div>
    </div>

  </div>

  <!-- Bottom Bar -->
  <div class="footer-bottom">
    <p>© <?php echo date('Y'); ?> Bhuraro. All rights reserved.</p>
    <div class="footer-links">
      <a href="privacy.php">Privacy Policy</a>
      <a href="terms.php">Terms of Service</a>
      <a href="privacy.php">Cookie Policy</a>
    </div>
  </div>
</footer>

<!-- Chatbot UI -->
<div class="chatbot-container">
    <button class="chatbot-toggle" id="chat-toggle">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
    </button>
</div>

<script src="assets/js/main.js?v=<?php echo time(); ?>"></script>
<link rel="stylesheet" href="assets/css/style.css?v=<?php echo time(); ?>">
</body>
</html>
