<?php
$pageTitle = "Help Center | Bhuraro";
include 'includes/header.php';
?>

<div class="container main-content" style="padding-top: 64px; padding-bottom: 64px;">
    <div style="max-width: 800px; margin: 0 auto;">
        <h1 class="page-title" style="text-align: center; margin-bottom: 48px;">How can we help?</h1>

        <div class="search-helpbox" style="margin-bottom: 48px;">
            <input type="text" placeholder="Search for help..." class="form-input" style="width: 100%; padding: 16px; font-size: 18px;">
        </div>

        <div class="help-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px;">
            <div class="help-card" style="padding: 24px; background: white; border: 1px solid var(--color-border-light); border-radius: var(--radius-md);">
                <h3><a href="#" style="color: var(--color-primary); display: flex; align-items: center; gap: 8px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>
                    Flights
                </a></h3>
                <p>Learn about booking, changes, and cancellations.</p>
            </div>
            <div class="help-card" style="padding: 24px; background: white; border: 1px solid var(--color-border-light); border-radius: var(--radius-md);">
                <h3><a href="#" style="color: var(--color-primary); display: flex; align-items: center; gap: 8px;">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><path d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4z"/></svg>
                    Hotels
                </a></h3>
                <p>Room bookings, amenities, and policies.</p>
            </div>
            <div class="help-card" style="padding: 24px; background: white; border: 1px solid var(--color-border-light); border-radius: var(--radius-md);">
                <h3><a href="#" style="color: var(--color-primary); display: flex; align-items: center; gap: 8px;">
                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/></svg>
                    Car Hire
                </a></h3>
                <p>Rentals, insurance, and pickup details.</p>
            </div>
            <div class="help-card" style="padding: 24px; background: white; border: 1px solid var(--color-border-light); border-radius: var(--radius-md);">
               <h3><a href="#" style="color: var(--color-primary); display: flex; align-items: center; gap: 8px;">
                   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="20" height="20"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
                   Got a question about a booking?
               </a></h3>
               <p>Find answers to specific booking queries.</p>
            </div>
        </div>

        <div style="margin-top: 64px;">
            <h2 class="section-title">Browse articles by topic</h2>
            <ul class="help-topics" style="list-style: none; padding: 0; margin-top: 24px;">
                <li style="border-bottom: 1px solid var(--color-border-light); padding: 16px 0;">
                    <a href="#" style="display: flex; justify-content: space-between; align-items: center; color: var(--color-text);">
                        <span>Searching</span>
                        <span>Learn more →</span>
                    </a>
                </li>
                 <li style="border-bottom: 1px solid var(--color-border-light); padding: 16px 0;">
                    <a href="#" style="display: flex; justify-content: space-between; align-items: center; color: var(--color-text);">
                        <span>Prices</span>
                        <span>Learn more →</span>
                    </a>
                </li>
                 <li style="border-bottom: 1px solid var(--color-border-light); padding: 16px 0;">
                    <a href="#" style="display: flex; justify-content: space-between; align-items: center; color: var(--color-text);">
                         <span>Bookings</span>
                        <span>Learn more →</span>
                    </a>
                </li>
                 <li style="border-bottom: 1px solid var(--color-border-light); padding: 16px 0;">
                    <a href="#" style="display: flex; justify-content: space-between; align-items: center; color: var(--color-text);">
                        <span>Travelling</span>
                        <span>Learn more →</span>
                    </a>
                </li>
                 <li style="border-bottom: 1px solid var(--color-border-light); padding: 16px 0;">
                    <a href="#" style="display: flex; justify-content: space-between; align-items: center; color: var(--color-text);">
                         <span>About</span>
                        <span>Learn more →</span>
                    </a>
                </li>
                 <li style="border-bottom: 1px solid var(--color-border-light); padding: 16px 0;">
                    <a href="#" style="display: flex; justify-content: space-between; align-items: center; color: var(--color-text);">
                         <span>Privacy, Trust and Online Safety</span>
                        <span>Learn more →</span>
                    </a>
                </li>
            </ul>
        </div>
        
        <div style="margin-top: 64px; text-align: center; padding: 32px; background: var(--color-bg-light); border-radius: var(--radius-md);">
            <h2 class="section-title" style="margin-bottom: 16px;">Still need help?</h2>
            <p style="margin-bottom: 24px; color: var(--color-text-secondary);">If you couldn't find the answer you're looking for, please contact our support team.</p>
            <a href="mailto:support@bhuraro.com" class="btn-primary">Contact Us: support@bhuraro.com</a>
        </div>

    </div>
</div>

<?php include 'includes/footer.php'; ?>
