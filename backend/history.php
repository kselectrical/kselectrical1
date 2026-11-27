<?php
// history.php - Bill History with Date, Month, and Year Filters for KS Electrical and AC Services
require_once 'auth_check.php';
require_once 'db_connect.php';

// Handle Delete Action securely via POST + CSRF
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    if (verify_csrf_token($_POST['csrf_token'] ?? '')) {
        $delete_id = intval($_POST['delete_id']);
        if ($delete_id > 0) {
            $stmt_del = $connect->prepare("DELETE FROM `invoices` WHERE `id` = ?");
            if ($stmt_del) {
                $stmt_del->bind_param("i", $delete_id);
                $stmt_del->execute();
                $stmt_del->close();
            }
        }
    }
    header("Location: history.php");
    exit;
}

// Get filter inputs
$search = isset($_GET['search']) ? trim($_GET['search']) : '';
$filter_date = isset($_GET['filter_date']) ? trim($_GET['filter_date']) : '';
$filter_month = isset($_GET['filter_month']) ? trim($_GET['filter_month']) : '';
$filter_year = isset($_GET['filter_year']) ? trim($_GET['filter_year']) : '';

// Build parameterized SQL where clause dynamically
$where_clauses = [];
$param_types = '';
$param_values = [];

if ($search !== '') {
    $where_clauses[] = "(`customer_name` LIKE ? OR `customer_phone` LIKE ?)";
    $like = '%' . $search . '%';
    $param_types .= 'ss';
    $param_values[] = $like;
    $param_values[] = $like;
}
if ($filter_date !== '' && preg_match('/^\d{4}-\d{2}-\d{2}$/', $filter_date)) {
    $where_clauses[] = "DATE(`invoice_date`) = ?";
    $param_types .= 's';
    $param_values[] = $filter_date;
}
if ($filter_month !== '' && intval($filter_month) >= 1 && intval($filter_month) <= 12) {
    $where_clauses[] = "MONTH(`invoice_date`) = ?";
    $param_types .= 'i';
    $param_values[] = intval($filter_month);
}
if ($filter_year !== '' && intval($filter_year) >= 2000 && intval($filter_year) <= 2100) {
    $where_clauses[] = "YEAR(`invoice_date`) = ?";
    $param_types .= 'i';
    $param_values[] = intval($filter_year);
}

$where_clause = count($where_clauses) > 0 ? ("WHERE " . implode(" AND ", $where_clauses)) : "";

// Fetch filtered invoices via prepared statement
$sql_invoices = "SELECT * FROM `invoices` $where_clause ORDER BY `id` DESC";
$stmt_list = $connect->prepare($sql_invoices);
$res_invoices = false;
if ($stmt_list) {
    if ($param_types !== '') {
        $stmt_list->bind_param($param_types, ...$param_values);
    }
    $stmt_list->execute();
    $res_invoices = $stmt_list->get_result();
}
$num_invoices = $res_invoices ? $res_invoices->num_rows : 0;
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bill History | KS Electrical and AC Services</title>
    <link rel="stylesheet" href="style.css?v=<?php echo time(); ?>">
</head>
<body>

<header>
    <div class="container header-container">
        <div class="logo-section">
            <h1 style="display: flex; align-items: center; gap: 8px; font-size: 18px;">
                <?php if (file_exists('logo.png')) { ?>
                    <img src="logo.png" alt="Logo" style="height: 28px; width: auto; object-fit: contain;">
                <?php } ?>
                KS Electrical and AC Services
            </h1>
            <span>Kaushindra Singh • Billing System</span>
        </div>
        <nav>
            <a href="index.php">Dashboard</a>
            <a href="customers.php">Customers & Bookings</a>
            <a href="technicians.php">Technicians</a>
            <a href="history.php" class="active">Bill History</a>
            <a href="create_invoice.php">Create New Bill</a>
            <a href="logout.php" style="color: var(--danger); margin-left: 10px;">Logout</a>
        </nav>
    </div>
</header>

<div class="container">
    <!-- Title and Action -->
    <div class="section-title-bar">
        <h2>Bill History & Filters (बिलों का इतिहास)</h2>
        <a href="create_invoice.php" class="btn btn-primary">+ Create New Bill</a>
    </div>

    <!-- Filters Card -->
    <div class="card" style="margin-bottom: 20px;">
        <div class="card-header">Filter & Search Bills (बिल फ़िल्टर करें)</div>
        <div class="card-body">
            <form method="GET" class="filter-form">
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 15px; align-items: end;">
                    <div class="form-group">
                        <label>Search Customer Name/Phone</label>
                        <input type="text" class="form-control" name="search" placeholder="Search customer..." value="<?php echo htmlspecialchars($search); ?>">
                    </div>
                    <div class="form-group">
                        <label>Specific Date (तारीख)</label>
                        <input type="date" class="form-control" name="filter_date" value="<?php echo htmlspecialchars($filter_date); ?>">
                    </div>
                    <div class="form-group">
                        <label>Month (महीना)</label>
                        <select class="form-control" name="filter_month">
                            <option value="">-- All Months --</option>
                            <?php
                            $months = [
                                1 => "January (जनवरी)", 2 => "February (फ़रवरी)", 3 => "March (मार्च)",
                                4 => "April (अप्रैल)", 5 => "May (मई)", 6 => "June (जून)",
                                7 => "July (जुलाई)", 8 => "August (अगस्त)", 9 => "September (सितंबर)",
                                10 => "October (अक्टूबर)", 11 => "November (नवंबर)", 12 => "December (दिसंबर)"
                            ];
                            foreach ($months as $num => $name) {
                                $selected = ($filter_month !== '' && intval($filter_month) === $num) ? 'selected' : '';
                                echo "<option value='$num' $selected>$name</option>";
                            }
                            ?>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Year (साल)</label>
                        <select class="form-control" name="filter_year">
                            <option value="">-- All Years --</option>
                            <?php
                            $current_year = intval(date('Y'));
                            for ($y = $current_year - 2; $y <= $current_year + 5; $y++) {
                                $selected = ($filter_year !== '' && intval($filter_year) === $y) ? 'selected' : '';
                                echo "<option value='$y' $selected>$y</option>";
                            }
                            ?>
                        </select>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <button type="submit" class="btn btn-primary" style="flex: 1; padding: 10px 12px; height: 38px;">Apply Filters</button>
                        <a href="history.php" class="btn btn-secondary" style="padding: 10px 12px; height: 38px; text-decoration: none; text-align: center; line-height: 18px;">Reset</a>
                    </div>
                </div>
            </form>
        </div>
    </div>

    <!-- Bills List Card -->
    <div class="card">
        <div class="card-header">
            <span>Invoices Found (<?php echo $num_invoices; ?>)</span>
            <a href="index.php" style="font-size: 12px; color: var(--primary); text-decoration: none;">← Back to Dashboard</a>
        </div>
        <div class="card-body" style="padding: 0;">
            <div class="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th style="width: 10%;">Bill No.</th>
                            <th style="width: 15%;">Date</th>
                            <th style="width: 25%;">Customer Name</th>
                            <th style="width: 15%;">Phone</th>
                            <th style="width: 15%; text-align: right;">Amount</th>
                            <th style="width: 10%; text-align: center;">Status</th>
                            <th style="width: 10%; text-align: center;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        <?php 
                        if ($res_invoices && $res_invoices->num_rows > 0) {
                            while($inv = $res_invoices->fetch_assoc()) { 
                        ?>
                        <tr>
                            <td><strong>#KS-<?php echo str_pad($inv['id'], 4, '0', STR_PAD_LEFT); ?></strong></td>
                            <td><?php echo date('d-m-Y', strtotime($inv['invoice_date'])); ?></td>
                            <td><?php echo htmlspecialchars($inv['customer_name']); ?></td>
                            <td><?php echo htmlspecialchars($inv['customer_phone']); ?></td>
                            <td style="text-align: right; font-weight: 600;">₹<?php echo number_format($inv['grand_total'], 2); ?></td>
                            <td style="text-align: center;">
                                <span class="badge <?php 
                                    if ($inv['payment_status'] == 'Paid') echo 'badge-success';
                                    elseif ($inv['payment_status'] == 'Unpaid') echo 'badge-danger';
                                    else echo 'badge-warning';
                                ?>">
                                    <?php echo $inv['payment_status']; ?>
                                </span>
                            </td>
                            <td style="text-align: center; white-space: nowrap;">
                                <a href="view_invoice.php?id=<?php echo $inv['id']; ?>" class="btn btn-primary" style="padding: 5px 10px; font-size: 11px;">View/Print</a>
                                <a href="edit_invoice.php?id=<?php echo $inv['id']; ?>" class="btn btn-success" style="padding: 5px 10px; font-size: 11px; background-color: var(--secondary);">Edit</a>
                                <form method="POST" style="display: inline;" onsubmit="return confirm('Are you sure you want to delete this bill?');">
                                    <input type="hidden" name="csrf_token" value="<?php echo htmlspecialchars(csrf_token()); ?>">
                                    <input type="hidden" name="delete_id" value="<?php echo intval($inv['id']); ?>">
                                    <button type="submit" class="btn btn-danger" style="padding: 5px 10px; font-size: 11px;">Delete</button>
                                </form>
                            </td>
                        </tr>
                        <?php 
                            }
                        } else { 
                        ?>
                        <tr>
                            <td colspan="7" style="text-align: center; padding: 40px; color: var(--text-muted);">
                                No invoices found matching the selected filters.
                            </td>
                        </tr>
                        <?php } ?>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</div>

<?php include_once 'search_widget.php'; ?>
</body>
</html>
