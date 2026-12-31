<?php
// functions.php - small functions used by the admission pages

// makes text safe before printing it on the page (stops XSS)
function esc($text) {
    return htmlspecialchars($text, ENT_QUOTES, "UTF-8");
}

// reads a value from $_POST and removes extra spaces
function getPost($key) {
    if (isset($_POST[$key]) && is_string($_POST[$key])) {
        return trim($_POST[$key]);
    }
    return "";
}

// list of courses (code => full name)
function getCourses() {
    return array(
        "CSE" => "B.Tech Computer Science",
        "IT" => "B.Tech Information Technology",
        "ECE" => "B.Tech Electronics",
        "ME" => "B.Tech Mechanical",
        "CE" => "B.Tech Civil"
    );
}

// checks the admission details and returns an array of error messages
// (empty array means everything is correct)
function validateAdmission($name, $roll, $email, $mobile, $course, $gender) {
    $errors = array();
    $courses = getCourses();

    if ($name === "") {
        $errors[] = "Full name is required.";
    } elseif (!preg_match("/^[A-Za-z ]+$/", $name)) {
        $errors[] = "Name can only have letters and spaces.";
    } elseif (strlen($name) > 100) {
        $errors[] = "Name is too long.";
    }

    if ($roll === "") {
        $errors[] = "Roll number is required.";
    } elseif (!preg_match("/^[A-Za-z0-9]{1,15}$/", $roll)) {
        $errors[] = "Roll number can only have letters and numbers (maximum 15).";
    }

    if ($email === "") {
        $errors[] = "Email address is required.";
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 100) {
        $errors[] = "Email address is not valid.";
    }

    if ($mobile === "") {
        $errors[] = "Mobile number is required.";
    } elseif (!preg_match("/^[0-9]{10}$/", $mobile)) {
        $errors[] = "Mobile number must have exactly 10 digits.";
    }

    if (!array_key_exists($course, $courses)) {
        $errors[] = "Please select a valid course.";
    }

    if (!in_array($gender, array("Male", "Female", "Other"))) {
        $errors[] = "Please select a gender.";
    }

    return $errors;
}
