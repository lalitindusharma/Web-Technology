<?php
// admin_admissions.php - admin page to see, edit and delete admission records

require "db.php";
require "functions.php";

// message shown after edit / delete
$message = "";
$messageType = "msg-success";

if (isset($_GET["msg"])) {
    if ($_GET["msg"] === "updated") {
        $message = "Record updated successfully.";
    } elseif ($_GET["msg"] === "deleted") {
        $message = "Record deleted successfully.";
    } elseif ($_GET["msg"] === "notfound") {
        $message = "That record was not found.";
        $messageType = "msg-error";
    }
}

// READ - get all records
$stmt = $conn->prepare("SELECT id, student_name, roll_number, email, mobile, course, gender FROM admissions ORDER BY id DESC");
$stmt->execute();
$result = $stmt->get_result();
$total = $result->num_rows;

$pageTitle = "Admin - Admissions";
include "header.php";
?>

    <main>
        <h2 class="page-title">Admission Records (Admin)</h2>

<?php if ($message !== "") { ?>
        <div class="notice <?php echo $messageType; ?>"><?php echo esc($message); ?></div>
<?php } ?>

        <div class="admin-top">
            <p>Total records: <b><?php echo $total; ?></b></p>
            <a href="admission.html" class="btn btn-small">Add New Admission</a>
        </div>

<?php if ($total == 0) { ?>
        <div class="card">No admission records found yet.</div>
<?php } else { ?>
        <div class="table-wrap">
            <table>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Roll No</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Course</th>
                    <th>Gender</th>
                    <th>Actions</th>
                </tr>
<?php while ($row = $result->fetch_assoc()) { ?>
                <tr>
                    <td><?php echo $row["id"]; ?></td>
                    <td><?php echo esc($row["student_name"]); ?></td>
                    <td><?php echo esc($row["roll_number"]); ?></td>
                    <td><?php echo esc($row["email"]); ?></td>
                    <td><?php echo esc($row["mobile"]); ?></td>
                    <td><?php echo esc($row["course"]); ?></td>
                    <td><?php echo esc($row["gender"]); ?></td>
                    <td class="action-cell">
                        <a href="edit_admission.php?id=<?php echo $row["id"]; ?>" class="btn btn-small">Edit</a>
                        <form method="post" action="delete_admission.php" onsubmit="return confirm('Are you sure you want to delete this record?');">
                            <input type="hidden" name="id" value="<?php echo $row["id"]; ?>">
                            <button type="submit" class="btn btn-small btn-red">Delete</button>
                        </form>
                    </td>
                </tr>
<?php } ?>
            </table>
        </div>
<?php } ?>
    </main>

<?php
$stmt->close();
include "footer.php";
?>
