<?php
$pageTitle = "All Services & Widgets Hub | Bhuraro";
$currentPage = "services";
include 'includes/header.php';
?>

<div class="services-wrapper" style="padding-top: 120px; background: #f8fafc; min-height: 100vh; font-family: 'Inter', sans-serif;">
    <div class="container" style="max-width: 1200px; margin: 0 auto; padding: 0 20px 60px;">
        
        <!-- Hero Header -->
        <div class="services-hero" style="text-align: center; margin-bottom: 40px; background: linear-gradient(135deg, #0B3C5D 0%, #051A2C 100%); padding: 50px 30px; border-radius: 20px; color: #fff; box-shadow: 0 10px 30px rgba(11, 60, 93, 0.15); position: relative; overflow: hidden;">
            <div style="position: absolute; top: -50%; left: -20%; width: 600px; height: 600px; background: radial-gradient(circle, rgba(0, 188, 214, 0.1) 0%, transparent 60%); pointer-events: none;"></div>
            <h1 style="font-size: 36px; font-weight: 800; margin-bottom: 12px; letter-spacing: -0.5px;">All Services & Search Tools</h1>
            <p style="font-size: 16px; color: #e2e8f0; max-width: 600px; margin: 0 auto 0; line-height: 1.5;">Access all travel search engines, maps, and flight compensation utilities in one centralized dashboard. Seamlessly find and compare flights, hotels, car rentals, and transfers.</p>
        </div>

        <!-- Navigation Tabs -->
        <div class="services-tabs" style="display: flex; gap: 10px; margin-bottom: 30px; overflow-x: auto; padding-bottom: 10px; border-bottom: 2px solid #e2e8f0;">
            <button class="service-tab-btn active" onclick="switchServiceTab('flights')" style="padding: 12px 24px; border: none; background: #fff; border-radius: 10px; font-weight: 700; font-size: 15px; color: #64748b; cursor: pointer; transition: 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                Flights & Routes
            </button>
            <button class="service-tab-btn" onclick="switchServiceTab('hotels')" style="padding: 12px 24px; border: none; background: #fff; border-radius: 10px; font-weight: 700; font-size: 15px; color: #64748b; cursor: pointer; transition: 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                Hotels & Map Search
            </button>
            <button class="service-tab-btn" onclick="switchServiceTab('cars')" style="padding: 12px 24px; border: none; background: #fff; border-radius: 10px; font-weight: 700; font-size: 15px; color: #64748b; cursor: pointer; transition: 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                Car Rentals & Taxis
            </button>
            <button class="service-tab-btn" onclick="switchServiceTab('compensation')" style="padding: 12px 24px; border: none; background: #fff; border-radius: 10px; font-weight: 700; font-size: 15px; color: #64748b; cursor: pointer; transition: 0.3s; box-shadow: 0 2px 4px rgba(0,0,0,0.02); display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="18" height="18"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
                Flight Compensation
            </button>
        </div>

        <!-- Tab Contents -->
        
        <!-- 1. FLIGHTS TAB -->
        <div id="service-flights" class="service-content-pane active-pane">
            <div style="display: grid; grid-template-columns: 1fr; gap: 30px;">
                
                <!-- Flight Map Widget -->
                <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                    <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                        Global Destination Flights Map
                    </h3>
                    <div class="widget-wrapper" style="min-height: 400px; position: relative; background: #f8fafc; border-radius: 10px; overflow: hidden;">
                        <script async src="https://tpwdgt.com/content?trs=497808&shmarker=703191&lang=en&powered_by=true&campaign_id=120&promo_id=8679" charset="utf-8"></script>
                    </div>
                </div>

                <!-- 2-column layout for other flight widgets -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px;">
                    
                    <!-- Popular Flights directions -->
                    <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                        <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                            Popular Flight Routes
                        </h3>
                        <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                            <script async src="https://tpwdgt.com/content?currency=USD&trs=497808&shmarker=703191&language=en&theme=1&powered_by=true&campaign_id=1&promo_id=1486" charset="utf-8"></script>
                        </div>
                    </div>

                    <!-- Flights Calendar -->
                    <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                        <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                            Low Price Calendar
                        </h3>
                        <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                            <script async src="https://tpwdgt.com/content?currency=USD&trs=497808&shmarker=703191&locale=en&from=&to=&country=&powered_by=true&height=&wtype=true&transfers_limit=10&bg_color=%23f5f5f5&button_color=%23239a54&button_font_color=%23ffffff&button_hover_color=%230274da&border_color=%23f9ac1a&input_font_color=%23c8ced4&input_bg_color=%23ffffff&input_label_color=%23c8ced4&icon_bg_color=%23ffffff&icon_arrow_color=%236c7c8c&icon_bg_color_mobile=%23f9ac1a&icon_arrow_color_mobile=%23ffffff&autocomplete_font_color=%23373f47&autocomplete_bg_color=%23ffffff&autocomplete_font_color_active=%23ffffff&autocomplete_bg_color_active=%23239a54&loader_color=%23f9ac1a&empty_color=%23373f47&info_bg_color=%23fff0cc&info_icon_color=%234a4a4a&info_caption_color=%234a4a4a&class_background=%23ffffff&class_font_color=%23373f47&class_header_color=%236c7c8c&class_button_background=%2326a65b&class_button_font_color=%23ffffff&class_button_background_hover=%230274da&class_comment_background=%23bfc0c4&class_comment_font=%23bfc0c4&more_background=&more_background_hover=&more_font_color=%230267c1&notification_background=%23f6f1ec&notification_border_color=%23e37f17&notification_color=%23373f47&transfer_background=%23f6f7f8&transfer_background_hover=%23f6f7f8&transfer_font_color=%23373f47&campaign_id=1&promo_id=2949" charset="utf-8" async></script>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <!-- 2. HOTELS TAB -->
        <div id="service-hotels" class="service-content-pane">
            <div style="display: grid; grid-template-columns: 1fr; gap: 30px;">
                
                <!-- Hotels Map Search -->
                <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                    <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                        Hotels Map Search
                    </h3>
                    <div class="widget-wrapper" style="min-height: 400px; background: #f8fafc; border-radius: 10px; overflow: hidden;">
                        <script async src="https://tpwdgt.com/content?trs=497808&shmarker=703191&locale=en&border_radius=5&plain=true&powered_by=true&promo_id=3408&campaign_id=86" charset="utf-8"></script>
                    </div>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px;">
                    
                    <!-- Hotels Selection Widget -->
                    <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                        <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                            Best Hotel Selections
                        </h3>
                        <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                            <script async src="https://tpwdgt.com/content?currency=USD&trs=497808&shmarker=703191&locale=en&powered_by=true&show_logo=true&limit=10&bg_color=%23FFFFFF&font_color=%234a4a4a&stars_color=%23dcdcdc&stars_active_color=%23f8bb15&dots_color=%238c8c8c&loader_color=%23ffb300&arrows_color=%238c8c8c&autoscroll=false&autoscroll_delay=5000&promo_id=2948&campaign_id=1" charset="utf-8" async></script>
                        </div>
                    </div>

                    <!-- Destination Hotel Deals -->
                    <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                        <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                            Hotel Deals Finder
                        </h3>
                        <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                            <script async src="https://tpwdgt.com/content?currency=USD&trs=497808&shmarker=703191&locale=en&city_id=2&category=4&amount=3&powered_by=true&campaign_id=137&promo_id=4497" charset="utf-8"></script>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <!-- 3. CAR RENTALS & TAXIS TAB -->
        <div id="service-cars" class="service-content-pane">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 30px;">
                
                <!-- Kiwitaxi Transfer Widget -->
                <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                    <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                        Kiwitaxi Airport Transfers
                    </h3>
                    <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                        <script async src="https://tpwdgt.com/content?currency=USD&trs=497808&shmarker=703191&locale=en&powered_by=true&transfer_options_limit=10&transfer_options=MCR&disable_currency_selector=true&hide_form_extras=true&hide_external_links=true&campaign_id=1&promo_id=3879" charset="utf-8" async="true"></script>
                    </div>
                </div>

                <!-- EconomyBookings Widget -->
                <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                    <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                        EconomyBookings Car Rental
                    </h3>
                    <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                        <script async src="https://tpwdgt.com/content?trs=497808&shmarker=703191&powered_by=true&country=153&lang=en&width=100&background=light&logo=true&header=true&gearbox=false&cars=false&border=true&footer=true&campaign_id=87&promo_id=4322" charset="utf-8"></script>
                    </div>
                </div>

                <!-- Taxi Widget (Alternative) -->
                <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                    <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                        Local Taxis & Transfers
                    </h3>
                    <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                        <script async src="https://tpwdgt.com/content?trs=497808&powered_by=true&shmarker=703191&language=ru&display_currency=RUB&transfer_type=any&hide_form_extras=true&hide_external_links=true&disable_currency_selector=true&campaign_id=1&promo_id=691" charset="utf-8" async></script>
                    </div>
                </div>

                <!-- EconomyBookings City Widget -->
                <div class="widget-card" style="background: #fff; padding: 25px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7;">
                    <h3 style="font-size: 18px; font-weight: 700; color: #0B3C5D; margin-bottom: 15px; display: flex; align-items: center; gap: 8px;">
                        <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #D4AF37;"></span>
                        EconomyBookings Destination Deals
                    </h3>
                    <div class="widget-wrapper" style="min-height: 250px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px;">
                        <script async src="//tpwdgt.com/content?trs=497808&shmarker=703191&locale=en&country=153&city=68511&powered_by=true&campaign_id=87&promo_id=2466" charset="utf-8"></script>
                    </div>
                </div>

            </div>
        </div>

        <!-- 4. FLIGHT COMPENSATION TAB -->
        <div id="service-compensation" class="service-content-pane">
            <div style="display: grid; grid-template-columns: 1fr; gap: 30px;">
                
                <div class="widget-card" style="background: #fff; padding: 35px; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.05); border: 1px solid #edf2f7; text-align: center;">
                    <h3 style="font-size: 22px; font-weight: 800; color: #0B3C5D; margin-bottom: 10px;">Claim Flight Delay Compensation</h3>
                    <p style="color: #64748b; font-size: 15px; max-width: 600px; margin: 0 auto 25px; line-height: 1.5;">Was your flight delayed or cancelled? You might be entitled to up to €600. Check your claim eligibility instantly using the official Compensair module below.</p>
                    <div class="widget-wrapper" style="min-height: 300px; background: #f8fafc; border-radius: 10px; overflow: hidden; padding: 10px; max-width: 800px; margin: 0 auto;">
                        <script async src="https://tpwdgt.com/content?currency=usd&trs=497808&shmarker=703191&powered_by=true&locale=en&campaign_id=111&promo_id=4484" charset="utf-8"></script>
                    </div>
                </div>

            </div>
        </div>

    </div>
</div>

<style>
/* Service Hub Styling */
.service-tab-btn {
    border: 2px solid transparent !important;
}
.service-tab-btn:hover {
    color: #0B3C5D !important;
    background: #edf2f7 !important;
}
.service-tab-btn.active {
    color: #fff !important;
    background: #0B3C5D !important;
    border-color: #0B3C5D !important;
    box-shadow: 0 4px 12px rgba(11, 60, 93, 0.2) !important;
}
.service-content-pane {
    display: none;
}
.service-content-pane.active-pane {
    display: block;
    animation: fadeIn 0.4s ease-out;
}
.widget-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.widget-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(0,0,0,0.08) !important;
}
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
}
</style>

<script>
function switchServiceTab(tabId) {
    // Buttons
    var buttons = document.querySelectorAll('.service-tab-btn');
    buttons.forEach(function(btn) {
        btn.classList.remove('active');
    });
    
    // Panes
    var panes = document.querySelectorAll('.service-content-pane');
    panes.forEach(function(pane) {
        pane.classList.remove('active-pane');
    });
    
    // Activate clicked
    event.currentTarget.classList.add('active');
    document.getElementById('service-' + tabId).classList.add('active-pane');
}
</script>

<?php include 'includes/footer.php'; ?>
