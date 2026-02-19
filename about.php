<?php
$pageTitle = "About Us";
include 'includes/header.php';
?>

<div class="about-page">
    <!-- Hero Section -->
    <section class="about-hero">
        <div class="container">
            <div class="about-heroContent">
                <h1 class="about-heroTitle">See Mother Earth 🌍</h1>
                <p class="about-heroDesc">Travel allows us to see the world, celebrate life, embrace humanity, and build trust.</p>
                <div class="about-heroButtons">
                    <button class="btn-primary" onclick="window.location.href='index.php'">Plan Your Trip →</button>
                    <button class="btn-secondary" onclick="window.location.href='help.php'">Learn More</button>
                </div>
            </div>
        </div>
    </section>

    <!-- Content Section -->
    <section class="about-content">
        <div class="container">
            <div class="about-textWrapper">
                <p class="about-p">
                    Our founder learned early that the <strong class="highlight">magic of life lies in the journey</strong>, not just the destination. After 12 years in hospitality, we saw how complicated travel planning can be — and we knew it could be easier, more joyful, and accessible for everyone.
                </p>
                <div class="about-divider"></div>
                <p class="about-p">
                    That’s why <strong class="highlight">Bhuraro brings everything together in one place</strong> — <br>
                    flights, hotels, activities, and experiences — making travel simple <br>
                    for families, dreamers, and adventurers.
                </p>
                <div class="about-divider"></div>
                <p class="about-p">
                    Our mission is to help everyone <strong class="highlight">see more, do more, and live more</strong> <br>
                    because travel allows us to see the world, celebrate life, embrace humanity, and <strong class="highlight">build trust</strong>.
                </p>
            </div>
        </div>
    </section>

    <!-- Map Section -->
    <section class="about-mapSection">
        <div class="container">
            <h2 class="about-mapTitle">From dreams to destinations — travel with trust, travel with Bhuraro.</h2>
            <div class="about-mapImage">
                <img src="assets/images/about/map.png" alt="Bhuraro World Map" style="opacity: 0.6; margin: 0 auto;">
            </div>
        </div>
    </section>
</div>

<?php include 'includes/footer.php'; ?>
