<?php
// edit_admission.php - UPDATE a student admission record

require "db.php";
require "functions.php";

// get the id (from the link first time, from the hidden field when saving)
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $id = (int) getPost("id");
} else {
    $id = isset($_GET["id"]) ? (int) $_GET["id"] : 0;
}

// get the old record from the database
$stmt = $conn->prepare("SELECT student_name, roll_number, email, mobile, course, gender FROM admissions WHERE id = ?");
$stmt->bind_param("i", $id);
$stmt->execute();
$result = $stmt->get_result();
$record = $result->fetch_assoc();
$stmt->close();

if ($record === null) {
    header("Location: admin_admissions.php?msg=notfound");
    exit;
}

// start with the saved values
$studentName = $record["student_name"];
$rollNumber = $record["roll_number"];
$email = $record["email"];
$mobile = $record["mobile"];
$course = $record["course"];
$gender = $record["gender"];
$errors = array();

// when the form is submitted
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $studentName = getPost("student_name");
    $rollNumber = strtoupper(getPost("roll_number"));
    $email = getPost("email");
    $mobile = getPost("mobile");
    $course = getPost("course");
    $gender = getPost("gender");

    $errors = validateAdmission($studentName, $rollNumber, $email, $mobile, $course, $gender);

    // roll number should not belong to some other record
    if (count($errors) == 0) {
        $stmt = $conn->prepare("SELECT id FROM admissions WHERE roll_number = ? AND id <> ?");
        $stmt->bind_param("si", $rollNumber, $id);
        $stmt->execute();
        $stmt->store_result();
        if ($stmt->num_rows > 0) {
            $errors[] = "Another record already has this roll number.";
        }
        $stmt->close();
    }

    if (count($errors) == 0) {
        $stmt = $conn->prepare("UPDATE admissions SET student_name = ?, roll_number = ?, email = ?, mobile = ?, course = ?, gender = ? WHERE id = ?");
        $stmt->bind_param("ssssssi", $studentName, $rollNumber, $email, $mobile, $course, $gender, $id);
        $stmt->execute();
        $stmt->close();

        header("Location: admin_admissions.php?msg=updated");
        exit;
    }
}

$courses = getCourses();
$pageTitle = "Edit Admission";
include "header.php";
?>

    <main>
        <h2 class="page-title">Edit Admission Record</h2>

        <div class="form-box">
<?php if (count($errors) > 0) { ?>
            <div class="notice msg-error">
                Please correct these errors:
                <ul>
<?php foreach ($errors as $error) { ?>
                    <li><?php echo esc($error); ?></li>
<?php } ?>
                </ul>
            </div>
<?php } ?>

            <form method="post" action="edit_admission.php">
                <input type="hidden" name="id" value="<?php echo $id; ?>">

                <label for="student_name">Full Name</label>
                <input type="text" id="student_name" name="student_name" value="<?php echo esc($studentName); ?>">

                <label for="roll_number">Roll Number</label>
                <input type="text" id="roll_number" name="roll_number" maxlength="15" value="<?php echo esc($rollNumber); ?>">

                <label for="email">Email Address</label>
                <input type="text" id="email" name="email" value="<?php echo esc($email); ?>">

                <label for="mobile">Mobile Number</label>
                <input type="text" id="mobile" name="mobile" maxlength="10" value="<?php echo esc($mobile); ?>">

                <label for="course">Course</label>
                <select id="course" name="course">
                    <option value="">-- Select Course --</option>
<?php foreach ($courses as $code => $courseName) { ?>
                    <option value="<?php echo esc($code); ?>"<?php if ($course === $code) { echo " selected"; } ?>><?php echo esc($courseName); ?></option>
<?php } ?>
                </select>

                <label>Gender</label>
                <div class="radio-row">
<?php foreach (array("Male", "Female", "Other") as $g) { ?>
                    <input type="radio" name="gender" id="gender<?php echo $g; ?>" value="<?php echo $g; ?>"<?php if ($gender === $g) { echo " checked"; } ?>>
                    <label for="gender<?php echo $g; ?>"><?php echo $g; ?></label>
<?php } ?>
                </div>

                <div class="form-buttons">
                    <button type="submit" class="btn">Update Record</button>
                    <a href="admin_admissions.php" class="btn btn-gray">Cancel</a>
                </div>
            </form>
        </div>
    </main>

<?php include "footer.php"; ?>
