<?php
// process_admission.php - receives the admission form (POST), checks it
// on the server and saves it in the database

require "db.php";
require "functions.php";

// if someone opens this page directly, send them to the form
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    header("Location: admission.html");
    exit;
}

// get the values from $_POST
$studentName = getPost("student_name");
$rollNumber = strtoupper(getPost("roll_number"));
$email = getPost("email");
$mobile = getPost("mobile");
$course = getPost("course");
$gender = getPost("gender");
$address = getPost("address");

// server side validation
$errors = validateAdmission($studentName, $rollNumber, $email, $mobile, $course, $gender);

if ($address === "") {
    $errors[] = "Address is required.";
} elseif (strlen($address) > 150) {
    $errors[] = "Address can have maximum 150 characters.";
}

// check if this roll number is already in the database
if (count($errors) == 0) {
    $stmt = $conn->prepare("SELECT id FROM admissions WHERE roll_number = ?");
    $stmt->bind_param("s", $rollNumber);
    $stmt->execute();
    $stmt->store_result();
    if ($stmt->num_rows > 0) {
        $errors[] = "An admission form with this roll number is already submitted.";
    }
    $stmt->close();
}

// save the record using a prepared statement
$saved = false;
if (count($errors) == 0) {
    $stmt = $conn->prepare("INSERT INTO admissions (student_name, roll_number, email, mobile, course, gender) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("ssssss", $studentName, $rollNumber, $email, $mobile, $course, $gender);
    $stmt->execute();
    $stmt->close();
    $saved = true;
}

$courses = getCourses();
$pageTitle = "Admission Result";
include "header.php";
?>

    <main>
        <h2 class="page-title">Admission Form Result</h2>

        <div class="form-box" style="max-width:600px;">
<?php if ($saved) { ?>
            <div class="notice msg-success">
                Thank you, <?php echo esc($studentName); ?>! Your admission form was submitted successfully.
            </div>

            <h3>Your Details</h3>
            <table class="details-table">
                <tr><td>Name</td><td><?php echo esc($studentName); ?></td></tr>
                <tr><td>Roll Number</td><td><?php echo esc($rollNumber); ?></td></tr>
                <tr><td>Email</td><td><?php echo esc($email); ?></td></tr>
                <tr><td>Mobile</td><td><?php echo esc($mobile); ?></td></tr>
                <tr><td>Course</td><td><?php echo esc($courses[$course]); ?></td></tr>
                <tr><td>Gender</td><td><?php echo esc($gender); ?></td></tr>
                <tr><td>Address</td><td><?php echo esc($address); ?></td></tr>
            </table>

            <p class="small-links"><a href="index.html">Back to Home</a></p>
<?php } else { ?>
            <div class="notice msg-error">
                Your form could not be submitted. Please correct these errors:
                <ul>
<?php foreach ($errors as $error) { ?>
                    <li><?php echo esc($error); ?></li>
<?php } ?>
                </ul>
            </div>

            <p class="small-links"><a href="admission.html">Go back to the admission form</a></p>
<?php } ?>
        </div>
    </main>

<?php include "footer.php"; ?>
