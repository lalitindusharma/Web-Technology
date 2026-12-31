College Website - HTML, CSS, JavaScript, PHP and MySQL

HOW TO RUN (XAMPP)
1. Copy this whole folder into  C:\xampp\htdocs\  (so you get C:\xampp\htdocs\college-website)
2. Open XAMPP Control Panel and start Apache and MySQL.
3. Open http://localhost/phpmyadmin  ->  Import tab  ->  choose database.sql  ->  Go
   (this creates the database college_db and the table admissions)
4. Open http://localhost/college-website/index.html in the browser.

PHP FILES
process_admission.php  - receives the admission form (POST), validates and saves it  (CREATE)
admin_admissions.php   - shows all records in a table                                (READ)
edit_admission.php     - edit a record                                               (UPDATE)
delete_admission.php   - delete a record                                             (DELETE)
db.php                 - database connection (mysqli)
functions.php          - esc(), getPost(), getCourses(), validateAdmission()
header.php, footer.php - common top and bottom part of the PHP pages
database.sql           - SQL to create college_db and the admissions table

NOTE: db.php uses the default XAMPP login (root, no password). If you set a MySQL
password, do not upload db.php to GitHub.
