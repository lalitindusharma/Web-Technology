<?php
// db.php - connects the website to the MySQL database
// These are the default XAMPP settings (user root, no password).
// If you set a password for MySQL, do NOT upload this file to GitHub.

$host = "localhost";
$dbUser = "root";
$dbPassword = "";
$dbName = "college_db";

// make mysqli throw errors so that we can catch them
mysqli_report(MYSQLI_REPORT_ERROR | MYSQLI_REPORT_STRICT);

try {
    $conn = new mysqli($host, $dbUser, $dbPassword, $dbName);
    $conn->set_charset("utf8mb4");
} catch (mysqli_sql_exception $e) {
    die("Could not connect to the database. Please start MySQL in XAMPP and check that college_db exists.");
}
