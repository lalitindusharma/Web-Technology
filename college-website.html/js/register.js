// register.js - student registration with live validation

var registerForm = document.getElementById("registerForm");
var fullNameBox = document.getElementById("fullName");
var rollBox = document.getElementById("rollNo");
var emailBox = document.getElementById("regEmail");
var mobileBox = document.getElementById("regMobile");
var branchBox = document.getElementById("branch");
var semesterBox = document.getElementById("semester");
var passBox = document.getElementById("regPassword");
var confirmBox = document.getElementById("confirmPassword");
var strengthBar = document.getElementById("strengthBar");
var strengthText = document.getElementById("strengthText");

// each function checks one field and returns true or false
function checkName() {
    var value = fullNameBox.value.trim();
    if (value === "") {
        setError("fullNameError", "Full name is required.");
        return false;
    }
    if (!isValidName(value)) {
        setError("fullNameError", "Name can only have letters and spaces.");
        return false;
    }
    if (value.length < 3) {
        setError("fullNameError", "Name must be at least 3 letters.");
        return false;
    }
    setError("fullNameError", "");
    return true;
}

function checkRoll() {
    var value = rollBox.value.trim();
    if (value === "") {
        setError("rollNoError", "Roll number is required.");
        return false;
    }
    if (!/^[A-Za-z0-9]+$/.test(value)) {
        setError("rollNoError", "Roll number can only have letters and numbers.");
        return false;
    }
    setError("rollNoError", "");
    return true;
}

function checkEmail() {
    var value = emailBox.value.trim();
    if (value === "") {
        setError("regEmailError", "Email address is required.");
        return false;
    }
    if (!isValidEmail(value)) {
        setError("regEmailError", "Email format is not correct (example: name@gmail.com).");
        return false;
    }
    setError("regEmailError", "");
    return true;
}

function checkMobile() {
    var value = mobileBox.value.trim();
    if (value === "") {
        setError("regMobileError", "Mobile number is required.");
        return false;
    }
    if (!isValidMobile(value)) {
        setError("regMobileError", "Mobile number must have exactly 10 digits.");
        return false;
    }
    setError("regMobileError", "");
    return true;
}

function checkBranch() {
    if (branchBox.value === "") {
        setError("branchError", "Please select your branch.");
        return false;
    }
    setError("branchError", "");
    return true;
}

function checkSemester() {
    if (semesterBox.value === "") {
        setError("semesterError", "Please select your semester.");
        return false;
    }
    setError("semesterError", "");
    return true;
}

function checkGender() {
    var selected = document.querySelector('input[name="regGender"]:checked');
    if (selected === null) {
        setError("regGenderError", "Please select your gender.");
        return false;
    }
    setError("regGenderError", "");
    return true;
}

// shows Weak / Medium / Strong under the password box
function showStrength() {
    var password = passBox.value;
    if (password === "") {
        strengthBar.style.width = "0%";
        strengthText.textContent = "";
        return;
    }
    var strength = getPasswordStrength(password);
    if (strength === "Weak") {
        strengthBar.style.width = "33%";
        strengthBar.style.backgroundColor = "#d32f2f";
    } else if (strength === "Medium") {
        strengthBar.style.width = "66%";
        strengthBar.style.backgroundColor = "#f9a825";
    } else {
        strengthBar.style.width = "100%";
        strengthBar.style.backgroundColor = "#2e7d32";
    }
    strengthText.textContent = "Password strength: " + strength;
}

function checkPassword() {
    var value = passBox.value;
    showStrength();
    if (value === "") {
        setError("regPasswordError", "Password is required.");
        return false;
    }
    if (value.length < 6) {
        setError("regPasswordError", "Password must be at least 6 characters.");
        return false;
    }
    setError("regPasswordError", "");
    return true;
}

function checkConfirm() {
    if (confirmBox.value === "") {
        setError("confirmPasswordError", "Please confirm your password.");
        return false;
    }
    if (confirmBox.value !== passBox.value) {
        setError("confirmPasswordError", "Passwords do not match.");
        return false;
    }
    setError("confirmPasswordError", "");
    return true;
}

// live validation - errors show while the user is typing
fullNameBox.addEventListener("input", checkName);
rollBox.addEventListener("input", checkRoll);
emailBox.addEventListener("input", checkEmail);
mobileBox.addEventListener("input", checkMobile);
branchBox.addEventListener("change", checkBranch);
semesterBox.addEventListener("change", checkSemester);
passBox.addEventListener("input", function () {
    checkPassword();
    if (confirmBox.value !== "") {
        checkConfirm();
    }
});
confirmBox.addEventListener("input", checkConfirm);

var genderRadios = document.querySelectorAll('input[name="regGender"]');
genderRadios.forEach(function (radio) {
    radio.addEventListener("change", checkGender);
});

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // check every field (so all the errors are shown together)
    var ok = true;
    if (!checkName()) { ok = false; }
    if (!checkRoll()) { ok = false; }
    if (!checkEmail()) { ok = false; }
    if (!checkMobile()) { ok = false; }
    if (!checkBranch()) { ok = false; }
    if (!checkSemester()) { ok = false; }
    if (!checkGender()) { ok = false; }
    if (!checkPassword()) { ok = false; }
    if (!checkConfirm()) { ok = false; }

    if (!ok) {
        showMessage("registerMessage", "Please correct the errors shown above.", "error");
        return;
    }

    var fullName = fullNameBox.value.trim();
    var roll = rollBox.value.trim().toUpperCase();
    var email = emailBox.value.trim().toLowerCase();
    var allStudents = getStudents();

    // check duplicate email or roll number using filter
    var sameEmail = allStudents.filter(s => s.email.toLowerCase() === email);
    var sameRoll = allStudents.filter(s => s.roll.toUpperCase() === roll);

    var duplicate = false;
    if (sameEmail.length > 0) {
        setError("regEmailError", "This email address is already registered.");
        duplicate = true;
    }
    if (sameRoll.length > 0) {
        setError("rollNoError", "This roll number is already registered.");
        duplicate = true;
    }
    if (duplicate) {
        showMessage("registerMessage", "Registration failed. This student is already registered.", "error");
        return;
    }

    var newStudent = {
        roll: roll,
        password: passBox.value,
        name: fullName,
        email: email,
        mobile: mobileBox.value.trim(),
        branch: branchBox.value,
        semester: semesterBox.value,
        gender: document.querySelector('input[name="regGender"]:checked').value
    };

    allStudents.push(newStudent);
    saveStudents(allStudents);

    registerForm.reset();
    showStrength();
    showMessage("registerMessage", "", "success");
    document.getElementById("registerMessage").innerHTML = 'Registration successful! <a href="login.html">Click here to login</a>';
});

// reset button - clear the errors, strength bar and message too
registerForm.addEventListener("reset", function () {
    var errorIds = ["fullNameError", "rollNoError", "regEmailError", "regMobileError", "branchError", "semesterError", "regGenderError", "regPasswordError", "confirmPasswordError"];
    errorIds.forEach(function (id) {
        setError(id, "");
    });
    strengthBar.style.width = "0%";
    strengthText.textContent = "";
    hideMessage("registerMessage");
    // counter must also go back to 0
    setTimeout(function () {
        fullNameBox.dispatchEvent(new Event("input"));
        setError("fullNameError", "");
    }, 0);
});
