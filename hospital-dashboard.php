<?php
/**
 * BHURARO — Hospital Partner Dashboard
 * Shows Partnership ID, leads inbox, profile, billing & agreement.
 */
session_start();
require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/medical-db.php';
$db = initMedicalTables();

// Auth check
if (empty($_SESSION['hospital_id'])) { header('Location: hospital-login.php'); exit; }
$hid = (int)$_SESSION['hospital_id'];
$stmt = $db->prepare("SELECT * FROM hospitals WHERE id = ?"); $stmt->execute([$hid]);
$hospital = $stmt->fetch();
if (!$hospital) { session_destroy(); header('Location: hospital-login.php'); exit; }

// Logout
if (isset($_GET['logout'])) { session_destroy(); header('Location: hospital-login.php'); exit; }

$view = $_GET['view'] ?? 'overview';
$plan = getPlanDetails($hospital['listing_plan']);
$partnerTypes = getPartnerTypes();
$pType = $partnerTypes[$hospital['partner_type'] ?? 'HOSP'] ?? $partnerTypes['HOSP'];
$pageTitle = 'Dashboard — ' . htmlspecialchars($hospital['name']);
$metaRobots = 'noindex,nofollow';
$extraCSS = '<link rel="stylesheet" href="assets/css/medical.css?v=' . time() . '">';
require_once 'includes/header.php';

// Stats
$totalLeads = $db->prepare("SELECT COUNT(*) FROM medical_inquiries WHERE hospital_id = ?"); $totalLeads->execute([$hid]); $totalLeads = $totalLeads->fetchColumn();
$newLeads = $db->prepare("SELECT COUNT(*) FROM medical_inquiries WHERE hospital_id = ? AND status='new'"); $newLeads->execute([$hid]); $newLeads = $newLeads->fetchColumn();
$converted = $db->prepare("SELECT COUNT(*) FROM medical_inquiries WHERE hospital_id = ? AND status='converted'"); $converted->execute([$hid]); $converted = $converted->fetchColumn();

// Profile completion %
$fields = ['name','email','phone','city','description','treatments','accreditation','doctors','photos'];
$filled = 0; foreach ($fields as $f) { if (!empty($hospital[$f])) $filled++; }
$profilePct = round(($filled / count($fields)) * 100);
?>

<main style="background:#F1F5F9; min-height:100vh; padding:30px 20px; font-family:'Inter',sans-serif;">
<div style="max-width:1200px; margin:0 auto; display:flex; gap:28px;">

<!-- Sidebar -->
<aside style="width:260px; flex-shrink:0;">
    <div style="background:#fff; border-radius:16px; padding:28px 20px; border:1px solid #E2E8F0; box-shadow:0 8px 20px rgba(10,25,47,0.04); position:sticky; top:20px;">
        <!-- Partner ID Card -->
        <div style="background:linear-gradient(135deg,#0A192F,#0F3460); padding:20px; border-radius:14px; color:#fff; margin-bottom:20px; text-align:center;">
            <div style="font-size:11px; text-transform:uppercase; letter-spacing:1.5px; color:rgba(255,255,255,0.6); margin-bottom:6px;">Partnership ID</div>
            <div id="partnerIdText" style="font-size:20px; font-weight:800; letter-spacing:1px; margin-bottom:10px;"><?php echo htmlspecialchars($hospital['partner_id'] ?? 'Pending...'); ?></div>
            <?php if ($hospital['partner_id']): ?>
            <button onclick="navigator.clipboard.writeText('<?php echo $hospital['partner_id']; ?>'); this.textContent='✓ Copied!'; setTimeout(()=>this.textContent='📋 Copy ID',1500);"
                style="background:rgba(255,255,255,0.15); border:1px solid rgba(255,255,255,0.2); color:#fff; padding:6px 14px; border-radius:8px; font-size:12px; cursor:pointer; font-weight:600;">📋 Copy ID</button>
            <?php endif; ?>
            <div style="font-size:12px; margin-top:10px; color:rgba(255,255,255,0.5);"><?php echo $pType['icon'] . ' ' . $pType['label']; ?> · <?php echo $plan['badge'] . ' ' . $plan['name']; ?></div>
        </div>

        <?php
        $navItems = [
            'overview' => ['📊','Overview'],
            'leads'    => ['📩','My Leads'],
            'profile'  => ['🏥','My Profile'],
            'billing'  => ['💳','Billing'],
            'agreement'=> ['📜','Agreement'],
        ];
        foreach ($navItems as $k => $v):
            $active = ($view === $k);
        ?>
        <a href="?view=<?php echo $k; ?>" style="display:flex; align-items:center; gap:10px; padding:13px 16px; text-decoration:none; font-size:14px; font-weight:<?php echo $active ? '700' : '600'; ?>; color:<?php echo $active ? '#0A192F' : '#64748B'; ?>; background:<?php echo $active ? '#F0F9FF' : 'transparent'; ?>; border-radius:10px; margin-bottom:4px; transition:all 0.2s;">
            <span style="font-size:16px;"><?php echo $v[0]; ?></span> <?php echo $v[1]; ?>
            <?php if ($k === 'leads' && $newLeads > 0): ?><span style="background:#EF4444; color:#fff; font-size:10px; font-weight:800; padding:2px 7px; border-radius:20px; margin-left:auto;"><?php echo $newLeads; ?></span><?php endif; ?>
        </a>
        <?php endforeach; ?>

        <div style="margin-top:16px; padding-top:16px; border-top:1px solid #F1F5F9;">
            <a href="?logout=1" style="display:flex; align-items:center; gap:10px; padding:13px 16px; color:#EF4444; text-decoration:none; font-weight:600; font-size:14px; border-radius:10px;">🚪 Logout</a>
        </div>
    </div>
</aside>

<!-- Main Content -->
<div style="flex:1; min-width:0;">

<?php if ($view === 'overview'): ?>
<!-- ===== OVERVIEW ===== -->
<div style="margin-bottom:28px;">
    <h1 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 4px;">Welcome, <?php echo htmlspecialchars(explode(' ', $hospital['name'])[0]); ?> 👋</h1>
    <p style="color:#64748B; margin:0; font-size:15px;">Here's your hospital performance at a glance.</p>
</div>

<!-- KPI Cards -->
<div style="display:grid; grid-template-columns:repeat(4,1fr); gap:18px; margin-bottom:28px;">
    <?php
    $kpis = [
        ['Total Leads', $totalLeads, '#10B981', '📩'],
        ['New Leads', $newLeads, '#0EA5E9', '🆕'],
        ['Converted', $converted, '#8B5CF6', '✅'],
        ['Profile Views', $hospital['profile_views'], '#F59E0B', '👁️'],
    ];
    foreach ($kpis as $kpi): ?>
    <div style="background:#fff; padding:24px; border-radius:14px; border:1px solid #E2E8F0;">
        <div style="font-size:12px; color:#64748B; text-transform:uppercase; letter-spacing:1px; font-weight:700; margin-bottom:8px;"><?php echo $kpi[0]; ?></div>
        <div style="display:flex; align-items:baseline; gap:8px;">
            <span style="font-size:36px; font-weight:800; color:#0A192F;"><?php echo $kpi[1]; ?></span>
            <span style="font-size:20px;"><?php echo $kpi[3]; ?></span>
        </div>
    </div>
    <?php endforeach; ?>
</div>

<!-- Profile Completion + Public Link -->
<div style="display:grid; grid-template-columns:1fr 1fr; gap:18px;">
    <div style="background:#fff; padding:28px; border-radius:14px; border:1px solid #E2E8F0;">
        <h3 style="font-size:16px; font-weight:700; color:#0A192F; margin:0 0 16px;">Profile Completion</h3>
        <div style="background:#E2E8F0; border-radius:10px; height:12px; overflow:hidden; margin-bottom:8px;">
            <div style="height:100%; background:linear-gradient(90deg,#00BCD4,#0EA5E9); border-radius:10px; width:<?php echo $profilePct; ?>%; transition:width 0.5s;"></div>
        </div>
        <div style="font-size:14px; color:#64748B;"><strong style="color:#0A192F;"><?php echo $profilePct; ?>%</strong> complete</div>
        <?php if ($profilePct < 100): ?>
        <a href="?view=profile" style="display:inline-block; margin-top:12px; font-size:13px; color:#0284C7; font-weight:600; text-decoration:none;">Complete your profile →</a>
        <?php endif; ?>
    </div>
    <div style="background:#fff; padding:28px; border-radius:14px; border:1px solid #E2E8F0;">
        <h3 style="font-size:16px; font-weight:700; color:#0A192F; margin:0 0 12px;">Your Public Profile</h3>
        <?php if ($hospital['partner_id']): ?>
        <div style="background:#F8FAFC; padding:12px 16px; border-radius:10px; border:1px solid #E2E8F0; font-size:13px; color:#334155; word-break:break-all; margin-bottom:12px;">
            bhuraro.com/hospitals/<?php echo htmlspecialchars($hospital['partner_id']); ?>
        </div>
        <button onclick="navigator.clipboard.writeText('https://bhuraro.com/hospitals/<?php echo $hospital['partner_id']; ?>'); this.textContent='✓ Copied!'; setTimeout(()=>this.textContent='📋 Copy Link',1500);"
            style="background:#0284C7; color:#fff; border:none; padding:8px 16px; border-radius:8px; font-size:13px; font-weight:600; cursor:pointer;">📋 Copy Link</button>
        <?php else: ?>
        <p style="color:#94A3B8; font-size:14px; margin:0;">Your profile link will be available once your account is approved.</p>
        <?php endif; ?>
    </div>
</div>

<?php elseif ($view === 'leads'): ?>
<!-- ===== LEADS INBOX ===== -->
<div style="margin-bottom:28px;">
    <h1 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 4px;">📩 Leads Inbox</h1>
    <p style="color:#64748B; margin:0; font-size:15px;">All patient inquiries sent to your hospital.</p>
</div>

<?php
$leadsStmt = $db->prepare("SELECT * FROM medical_inquiries WHERE hospital_id = ? ORDER BY id DESC");
$leadsStmt->execute([$hid]);
$leads = $leadsStmt->fetchAll();
?>

<?php if (empty($leads)): ?>
<div style="background:#fff; padding:60px; border-radius:16px; text-align:center; border:1px solid #E2E8F0;">
    <div style="font-size:56px; margin-bottom:16px;">📭</div>
    <h3 style="color:#0A192F; margin:0 0 8px;">No inquiries yet</h3>
    <p style="color:#94A3B8; margin:0;">Patient leads will appear here once your profile is live.</p>
</div>
<?php else: ?>
<?php foreach ($leads as $l): ?>
<div style="background:#fff; padding:24px; border-radius:14px; border:1px solid #E2E8F0; margin-bottom:14px;">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
        <div>
            <span style="font-weight:700; color:#0A192F; font-size:16px;"><?php echo htmlspecialchars($l['patient_name']); ?></span>
            <span style="font-size:12px; color:#64748B; margin-left:8px;">from <?php echo htmlspecialchars($l['patient_country']); ?></span>
        </div>
        <span style="font-size:11px; font-weight:700; padding:4px 10px; border-radius:20px; background:<?php echo $l['status']==='new'?'#DBEAFE':($l['status']==='contacted'?'#FEF3C7':($l['status']==='converted'?'#D1FAE5':'#F1F5F9')); ?>; color:<?php echo $l['status']==='new'?'#1D4ED8':($l['status']==='contacted'?'#92400E':($l['status']==='converted'?'#065F46':'#64748B')); ?>;">
            <?php echo ucfirst($l['status']); ?>
        </span>
    </div>
    <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:12px; font-size:13px; color:#475569;">
        <div><strong>Treatment:</strong> <?php echo htmlspecialchars($l['treatment_slug']); ?></div>
        <div><strong>Budget:</strong> <?php echo htmlspecialchars($l['budget_range'] ?: 'Not specified'); ?></div>
        <div><strong>Date:</strong> <?php echo date('M d, Y', strtotime($l['created_at'])); ?></div>
    </div>
    <?php if ($l['patient_email'] || $l['patient_whatsapp']): ?>
    <div style="display:flex; gap:12px; margin-top:12px;">
        <?php if ($l['patient_email']): ?><a href="mailto:<?php echo htmlspecialchars($l['patient_email']); ?>" style="font-size:13px; color:#0284C7; text-decoration:none; font-weight:600;">✉️ Email Patient</a><?php endif; ?>
        <?php if ($l['patient_whatsapp']): ?><a href="https://wa.me/<?php echo preg_replace('/[^0-9]/','',$l['patient_whatsapp']); ?>" target="_blank" style="font-size:13px; color:#22C55E; text-decoration:none; font-weight:600;">💬 WhatsApp</a><?php endif; ?>
    </div>
    <?php endif; ?>
</div>
<?php endforeach; ?>
<?php endif; ?>

<?php elseif ($view === 'profile'): ?>
<!-- ===== PROFILE ===== -->
<div style="margin-bottom:28px;">
    <h1 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 4px;">🏥 My Profile</h1>
    <p style="color:#64748B; margin:0; font-size:15px;">Your hospital information visible to patients.</p>
</div>
<div style="background:#fff; padding:32px; border-radius:16px; border:1px solid #E2E8F0;">
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px;">
        <?php
        $profileFields = [
            'Hospital Name' => $hospital['name'],
            'Partnership ID' => $hospital['partner_id'] ?? 'Pending',
            'Email' => $hospital['email'],
            'Phone' => $hospital['phone'] ?: '-',
            'WhatsApp' => $hospital['whatsapp'] ?: '-',
            'City' => $hospital['city'],
            'State' => $hospital['state'] ?: '-',
            'Accreditation' => $hospital['accreditation'] ?: '-',
            'Plan' => $plan['badge'] . ' ' . $plan['name'],
            'Status' => ucfirst($hospital['status']),
            'Profile Views' => $hospital['profile_views'],
            'Member Since' => date('M d, Y', strtotime($hospital['created_at'])),
        ];
        foreach ($profileFields as $label => $val): ?>
        <div style="padding:14px 0; border-bottom:1px solid #F1F5F9;">
            <div style="font-size:12px; color:#64748B; text-transform:uppercase; letter-spacing:0.5px; font-weight:700; margin-bottom:4px;"><?php echo $label; ?></div>
            <div style="font-size:15px; font-weight:600; color:#0A192F;"><?php echo htmlspecialchars($val); ?></div>
        </div>
        <?php endforeach; ?>
    </div>
    <?php if ($hospital['description']): ?>
    <div style="margin-top:20px; padding-top:20px; border-top:1px solid #E2E8F0;">
        <div style="font-size:12px; color:#64748B; text-transform:uppercase; letter-spacing:0.5px; font-weight:700; margin-bottom:8px;">Description</div>
        <p style="font-size:14px; color:#475569; line-height:1.7; margin:0;"><?php echo nl2br(htmlspecialchars($hospital['description'])); ?></p>
    </div>
    <?php endif; ?>
</div>

<?php elseif ($view === 'billing'): ?>
<!-- ===== BILLING ===== -->
<div style="margin-bottom:28px;">
    <h1 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 4px;">💳 Billing & Invoices</h1>
    <p style="color:#64748B; margin:0; font-size:15px;">Your lead fees and monthly invoices.</p>
</div>

<!-- Current Plan -->
<div style="background:#fff; padding:28px; border-radius:14px; border:1px solid #E2E8F0; margin-bottom:20px;">
    <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
            <div style="font-size:13px; color:#64748B; font-weight:600; margin-bottom:4px;">CURRENT PLAN</div>
            <div style="font-size:24px; font-weight:800; color:#0A192F;"><?php echo $plan['badge'] . ' ' . $plan['name']; ?></div>
        </div>
        <div style="text-align:right;">
            <div style="font-size:13px; color:#64748B;">Lead Fee</div>
            <div style="font-size:28px; font-weight:800; color:<?php echo $plan['color']; ?>;">$<?php echo $plan['lead_fee']; ?><span style="font-size:14px; font-weight:600;">/lead</span></div>
        </div>
    </div>
</div>

<!-- Invoice list -->
<?php
$invoices = $db->prepare("SELECT * FROM hospital_invoices WHERE hospital_id = ? ORDER BY generated_at DESC");
$invoices->execute([$hid]);
$invoices = $invoices->fetchAll();
?>
<?php if (empty($invoices)): ?>
<div style="background:#fff; padding:40px; border-radius:14px; text-align:center; border:1px solid #E2E8F0;">
    <div style="font-size:40px; margin-bottom:12px;">📄</div>
    <p style="color:#94A3B8; margin:0;">No invoices yet. Invoices are generated on the 1st of each month.</p>
</div>
<?php else: ?>
<div style="background:#fff; padding:28px; border-radius:14px; border:1px solid #E2E8F0;">
    <table style="width:100%; border-collapse:collapse;">
        <thead><tr style="border-bottom:2px solid #E2E8F0;">
            <th style="padding:12px; text-align:left; font-size:12px; color:#64748B; font-weight:700;">Invoice #</th>
            <th style="padding:12px; text-align:left; font-size:12px; color:#64748B; font-weight:700;">Month</th>
            <th style="padding:12px; text-align:left; font-size:12px; color:#64748B; font-weight:700;">Leads</th>
            <th style="padding:12px; text-align:left; font-size:12px; color:#64748B; font-weight:700;">Amount</th>
            <th style="padding:12px; text-align:left; font-size:12px; color:#64748B; font-weight:700;">Status</th>
        </tr></thead>
        <tbody>
        <?php foreach ($invoices as $inv): ?>
        <tr style="border-bottom:1px solid #F1F5F9;">
            <td style="padding:12px; font-weight:600; font-size:14px; color:#0A192F;"><?php echo htmlspecialchars($inv['invoice_number']); ?></td>
            <td style="padding:12px; font-size:14px; color:#475569;"><?php echo $inv['billing_month']; ?></td>
            <td style="padding:12px; font-size:14px; color:#475569;"><?php echo $inv['total_leads']; ?></td>
            <td style="padding:12px; font-size:14px; font-weight:700; color:#0A192F;">$<?php echo number_format($inv['total_amount'], 2); ?></td>
            <td style="padding:12px;"><span style="font-size:11px; font-weight:700; padding:4px 10px; border-radius:20px; background:<?php echo $inv['payment_status']==='paid'?'#D1FAE5':'#FEF3C7'; ?>; color:<?php echo $inv['payment_status']==='paid'?'#065F46':'#92400E'; ?>;"><?php echo ucfirst($inv['payment_status']); ?></span></td>
        </tr>
        <?php endforeach; ?>
        </tbody>
    </table>
</div>
<?php endif; ?>

<?php elseif ($view === 'agreement'): ?>
<!-- ===== AGREEMENT ===== -->
<div style="margin-bottom:28px;">
    <h1 style="font-size:26px; font-weight:800; color:#0A192F; margin:0 0 4px;">📜 My Agreement</h1>
    <p style="color:#64748B; margin:0; font-size:15px;">Your partnership agreement with Bhuraro.</p>
</div>
<div style="background:#fff; padding:32px; border-radius:14px; border:1px solid #E2E8F0;">
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:24px;">
        <div style="padding:16px; background:#F8FAFC; border-radius:12px;">
            <div style="font-size:12px; color:#64748B; font-weight:700; margin-bottom:4px;">PARTNERSHIP ID</div>
            <div style="font-size:18px; font-weight:800; color:#0A192F;"><?php echo htmlspecialchars($hospital['partner_id'] ?? 'Pending'); ?></div>
        </div>
        <div style="padding:16px; background:#F8FAFC; border-radius:12px;">
            <div style="font-size:12px; color:#64748B; font-weight:700; margin-bottom:4px;">PLAN TYPE</div>
            <div style="font-size:18px; font-weight:800; color:#0A192F;"><?php echo $plan['badge'] . ' ' . $plan['name']; ?></div>
        </div>
        <div style="padding:16px; background:#F8FAFC; border-radius:12px;">
            <div style="font-size:12px; color:#64748B; font-weight:700; margin-bottom:4px;">CONSENT DATE</div>
            <div style="font-size:15px; font-weight:600; color:#0A192F;"><?php echo $hospital['consent_date'] ? date('M d, Y H:i', strtotime($hospital['consent_date'])) : '-'; ?></div>
        </div>
        <div style="padding:16px; background:#F8FAFC; border-radius:12px;">
            <div style="font-size:12px; color:#64748B; font-weight:700; margin-bottom:4px;">CONSENT IP</div>
            <div style="font-size:15px; font-weight:600; color:#0A192F;"><?php echo htmlspecialchars($hospital['consent_ip'] ?? '-'); ?></div>
        </div>
    </div>
    <div style="text-align:center; padding-top:20px; border-top:1px solid #E2E8F0;">
        <a href="partnership-terms.php" target="_blank" class="med-btn med-btn-primary">📄 View Full Terms & Conditions</a>
    </div>
</div>

<?php endif; ?>
</div>
</div>
</main>

<?php require_once 'includes/footer.php'; ?>
