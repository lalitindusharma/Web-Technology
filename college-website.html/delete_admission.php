<?php
// delete_admission.php - DELETE a student admission record

require "db.php";
require "functions.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $id = (int) getPost("id");

    $stmt = $conn->prepare("DELETE FROM admissions WHERE id = ?");
    $stmt->bind_param("i", $id);
    $stmt->execute();
    $deleted = $stmt->affected_rows;
    $stmt->close();

    if ($deleted > 0) {
        header("Location: admin_admissions.php?msg=deleted");
    } else {
        header("Location: admin_admissions.php?msg=notfound");
    }
    exit;
}

// not a POST request - go back to the admin page
header("Location: admin_admissions.php");
exit;
