<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo isset($pageTitle) ? $pageTitle . " | Bhuraro" : "Bhuraro | One Search. All Travel. Travel with Trust."; ?></title>
    <meta name="description" content="Book cheap flights, hotels, and car rentals. One search, all travel.">
    
    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- CSS -->
    <link rel="stylesheet" href="assets/css/style.css">
    <?php if(isset($extraCSS)) echo $extraCSS; ?>
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="header-topRow">
                <!-- Logo -->
                <a href="index.php" class="header-logoLink">
                    <img src="assets/images/logo_with_png.png" alt="bhuraro.com Logo" class="header-logoImg">
                </a>

                <!-- Right Actions -->
                <div class="header-actions">
                    <a href="about.php" class="header-actionBtn">About</a>
                    <a href="help.php" class="header-actionBtn">Help</a>
                    <button class="header-langBtn">
                        <div class="header-flag">
                            <div class="header-flagOrange"></div>
                            <div class="header-flagWhite"></div>
                            <div class="header-flagGreen"></div>
                            <div class="header-flagWheel"></div>
                        </div>
                        <span>English (IN) | INR</span>
                    </button>
                </div>
            </div>
        </div>
    </header>
