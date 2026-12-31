// forgot-password.js - simulated forgot password feature

var forgotEmailBox = document.getElementById("forgotEmail");
var emailStep = document.getElementById("emailStep");
var passwordStep = document.getElementById("passwordStep");
var checkEmailBtn = document.getElementById("checkEmailBtn");
var resetBtn = document.getElementById("resetBtn");
var resetPassBox = document.getElementById("resetPassword");
var resetConfirmBox = document.getElementById("resetConfirm");

var foundEmail = "";

// step 1 - check if the email is registered
checkEmailBtn.addEventListener("click", function () {
    var email = forgotEmailBox.value.trim().toLowerCase();

    if (email === "") {
        showMessage("forgotMessage", "Please enter your email address.", "error");
        return;
    }
    if (!isValidEmail(email)) {
        showMessage("forgotMessage", "Email format is not correct.", "error");
        return;
    }

    var allStudents = getStudents();
    var student = allStudents.find(s => s.email.toLowerCase() === email);

    if (student === undefined) {
        showMessage("forgotMessage", "This email address is not registered.", "error");
        return;
    }

    foundEmail = email;
    emailStep.classList.add("hidden");
    passwordStep.classList.remove("hidden");
    hideMessage("forgotMessage");
});

// step 2 - set the new password
resetBtn.addEventListener("click", function () {
    var newPassword = resetPassBox.value;
    var confirmPassword = resetConfirmBox.value;

    if (newPassword === "" || confirmPassword === "") {
        showMessage("forgotMessage", "Please fill both password fields.", "error");
        return;
    }
    if (newPassword.length < 6) {
        showMessage("forgotMessage", "Password must be at least 6 characters.", "error");
        return;
    }
    if (newPassword !== confirmPassword) {
        showMessage("forgotMessage", "Passwords do not match.", "error");
        return;
    }

    var allStudents = getStudents();
    var student = allStudents.find(s => s.email.toLowerCase() === foundEmail);

    student.password = newPassword;
    saveStudents(allStudents);

    resetPassBox.value = "";
    resetConfirmBox.value = "";
    passwordStep.classList.add("hidden");
    showMessage("forgotMessage", "", "success");
    document.getElementById("forgotMessage").innerHTML = 'Password updated successfully. <a href="login.html">Click here to login</a>';
});
