<?php
/**
 * BHURARO — Medical Visa Guide for India
 * Comprehensive guide for international patients on obtaining an Indian Medical Visa.
 */
$pageTitle = 'Medical Visa for India — Complete Guide for Patients | Bhuraro';
$metaDescription = 'Step-by-step guide to applying for an Indian Medical Visa. Documents required, processing time, and tips for international patients travelling to India for treatment.';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';
?>

<section class="treat-hero" style="padding:60px 0 40px;">
    <div class="container" style="text-align:center;">
        <div class="med-hero-badge">📋 Patient Guide</div>
        <h1 style="font-size:36px;">Medical Visa for India — Complete Guide</h1>
        <p class="treat-hero-tagline" style="margin-left:auto; margin-right:auto;">Everything you need to know about applying for an Indian Medical Visa (MED Visa) as an international patient.</p>
    </div>
</section>

<section class="med-section">
    <div class="container" style="max-width:850px;">

        <h2 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 16px;">What is an Indian Medical Visa?</h2>
        <p style="font-size:16px; color:#475569; line-height:1.8; margin:0 0 40px;">
            The Indian Medical Visa (MED Visa) is a special visa category for foreign nationals seeking medical treatment in India. It is different from a tourist visa and is specifically designed for patients travelling to India for hospital care. The visa is valid for up to 6 months and can be extended based on medical requirements. Up to 2 attendants (Medical Attendant Visa) can accompany the patient.
        </p>

        <h2 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 24px;">Step-by-Step Application Process</h2>
        <div class="steps-grid" style="grid-template-columns:1fr; gap:20px; margin-bottom:48px;">
            <?php
            $visaSteps = [
                ['1', 'Get a Hospital Letter', 'Contact your chosen hospital in India and request an official invitation letter stating your treatment plan, estimated duration, and hospital details. Bhuraro can help you connect with verified hospitals.'],
                ['2', 'Fill Online Application', 'Visit the Indian Visa Online portal (indianvisaonline.gov.in) and fill the visa application form. Select "Medical Visa" as the visa type. Upload your passport photo and passport scan.'],
                ['3', 'Prepare Documents', 'Gather all required documents: passport (6+ months validity), hospital letter, medical reports, proof of finances, passport-size photos, and flight itinerary.'],
                ['4', 'Submit at Embassy/VFS', 'Submit your application at the nearest Indian Embassy, Consulate, or VFS Global center. Pay the visa fee. Processing typically takes 3–5 working days.'],
                ['5', 'Receive Your Visa', 'Once approved, you will receive your Medical Visa stamped in your passport or as an e-Visa. You can now book your flight and travel to India for treatment.'],
            ];
            foreach ($visaSteps as $s): ?>
            <div style="display:flex; gap:20px; align-items:flex-start; background:#fff; padding:24px; border-radius:14px; border:1px solid #E2E8F0;">
                <div class="step-num" style="margin:0; flex-shrink:0;"><?php echo $s[0]; ?></div>
                <div>
                    <h3 style="font-size:18px; font-weight:700; color:#0A192F; margin:0 0 8px;"><?php echo $s[1]; ?></h3>
                    <p style="font-size:14px; color:#64748B; margin:0; line-height:1.7;"><?php echo $s[2]; ?></p>
                </div>
            </div>
            <?php endforeach; ?>
        </div>

        <h2 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 20px;">Documents Required</h2>
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:48px;">
            <?php
            $docs = [
                'Valid Passport (6+ months validity)',
                'Completed Visa Application Form',
                'Passport-size Photographs (2)',
                'Hospital Invitation / Appointment Letter',
                'Medical Reports & Diagnosis',
                'Proof of Financial Means',
                'Flight Itinerary / Booking',
                'Travel Insurance (recommended)',
            ];
            foreach ($docs as $d): ?>
            <div style="background:#F0FDF4; padding:14px 18px; border-radius:10px; font-size:14px; font-weight:600; color:#166534; border:1px solid #BBF7D0;">
                ✅ <?php echo $d; ?>
            </div>
            <?php endforeach; ?>
        </div>

        <h2 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 16px;">Visa Fees & Processing Time</h2>
        <div style="overflow-x:auto; margin-bottom:48px;">
            <table style="width:100%; border-collapse:collapse; background:#fff; border-radius:12px; overflow:hidden; border:1px solid #E2E8F0;">
                <thead>
                    <tr style="background:#0B3C5D; color:#fff;">
                        <th style="padding:14px 20px; text-align:left; font-size:14px;">Country</th>
                        <th style="padding:14px 20px; text-align:left; font-size:14px;">Approx. Fee</th>
                        <th style="padding:14px 20px; text-align:left; font-size:14px;">Processing Time</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                    $fees = [
                        ['United Kingdom', '$130–$160', '3–5 working days'],
                        ['United States', '$100–$150', '3–5 working days'],
                        ['Canada', '$100–$140', '5–7 working days'],
                        ['Australia', '$100–$130', '3–5 working days'],
                        ['UAE', '$80–$120', '2–4 working days'],
                        ['Nigeria', '$60–$100', '5–7 working days'],
                    ];
                    foreach ($fees as $f): ?>
                    <tr style="border-bottom:1px solid #F1F5F9;">
                        <td style="padding:14px 20px; font-size:14px; font-weight:600; color:#0A192F;"><?php echo $f[0]; ?></td>
                        <td style="padding:14px 20px; font-size:14px; color:#475569;"><?php echo $f[1]; ?></td>
                        <td style="padding:14px 20px; font-size:14px; color:#475569;"><?php echo $f[2]; ?></td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>

        <h2 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 16px;">Important Tips</h2>
        <ul style="list-style:none; padding:0; margin:0 0 48px;">
            <?php
            $tips = [
                'Apply at least 2–3 weeks before your planned travel date.',
                'A Medical Attendant Visa allows up to 2 family members to accompany you.',
                'E-Medical Visa is available for citizens of most countries — check eligibility online.',
                'Keep multiple copies of your medical reports and hospital correspondence.',
                'Bhuraro can help you book flights, hotels, and airport transfers once your visa is approved.',
                'Some hospitals in India can assist with visa invitation letters — ask when you inquire through Bhuraro.',
            ];
            foreach ($tips as $tip): ?>
            <li style="background:#FFFBEB; border:1px solid #FDE68A; padding:14px 18px; border-radius:10px; margin-bottom:10px; font-size:14px; color:#92400E; font-weight:500; display:flex; align-items:flex-start; gap:10px;">
                <span style="font-size:16px;">💡</span> <?php echo $tip; ?>
            </li>
            <?php endforeach; ?>
        </ul>

        <!-- CTA -->
        <div style="text-align:center; background:linear-gradient(135deg, #0B3C5D, #051A2C); padding:48px 32px; border-radius:20px; color:#fff;">
            <h2 style="font-size:28px; font-weight:800; margin:0 0 12px;">Ready to Begin?</h2>
            <p style="color:#94A3B8; margin:0 0 28px; font-size:15px;">Find your hospital, get an invitation letter, and book your medical trip.</p>
            <div style="display:flex; gap:16px; justify-content:center; flex-wrap:wrap;">
                <a href="medical-tourism.php" class="med-btn med-btn-primary">Browse Treatments →</a>
                <a href="index.php" class="med-btn med-btn-outline">Book Flight ✈️</a>
            </div>
        </div>

        <div class="med-disclaimer">
            <strong>⚠️ Disclaimer:</strong> Visa requirements and fees may change without notice. Always check the official Indian government visa portal for the latest information. Bhuraro provides this guide for informational purposes only and is not responsible for visa decisions.
        </div>
    </div>
</section>

<?php require_once 'includes/footer.php'; ?>
