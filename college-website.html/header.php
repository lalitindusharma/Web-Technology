<?php
// header.php - top part of the page (same header as the other pages)
if (!isset($pageTitle)) {
    $pageTitle = "College";
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo esc($pageTitle); ?> - Greenfield Institute of Technology</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header>
        <div class="header-top">
            <div class="logo">
                <img src="images/logo.png" alt="College logo">
                <div>
                    <h1>Greenfield Institute of Technology</h1>
                    <p>Approved by AICTE | Affiliated to State Technical University</p>
                </div>
            </div>
            <button type="button" id="themeBtn" class="theme-btn">Dark Mode</button>
        </div>
        <nav>
            <button type="button" id="menuBtn" class="menu-btn">&#9776; Menu</button>
            <ul id="navMenu">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="faculty.html">Faculty</a></li>
                <li><a href="students.html">Students</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="admission.html" class="active">Admission</a></li>
                <li><a href="login.html">Login</a></li>
            </ul>
        </nav>
    </header>
