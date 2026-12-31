// validation.js - validation functions used on many pages

function isEmpty(value) {
    return value.trim() === "";
}

// arrow functions with regular expressions
const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
const isValidMobile = (mobile) => /^[0-9]{10}$/.test(mobile);
const isValidName = (name) => /^[A-Za-z ]+$/.test(name);

// shows an error text under a field
function setError(id, message) {
    document.getElementById(id).textContent = message;
}

// returns Weak, Medium or Strong
function getPasswordStrength(password) {
    var score = 0;

    if (password.length >= 8) {
        score++;
    }
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        score++;
    }
    if (/[0-9]/.test(password)) {
        score++;
    }
    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }

    if (score <= 1) {
        return "Weak";
    } else if (score <= 3) {
        return "Medium";
    } else {
        return "Strong";
    }
}

// shows a message in a message box (type is "success" or "error")
function showMessage(boxId, text, type) {
    var box = document.getElementById(boxId);
    box.textContent = text;
    box.className = "message";
    if (type === "success") {
        box.classList.add("msg-success");
    } else {
        box.classList.add("msg-error");
    }
    box.style.display = "block";
}

function hideMessage(boxId) {
    document.getElementById(boxId).style.display = "none";
}


// ---------- admission form (admission.html) ----------
var admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
    var courseSelect = document.getElementById("course");
    var courseInfo = document.getElementById("courseInfo");

    // change event - show some information about the selected course
    courseSelect.addEventListener("change", function () {
        if (courseSelect.value === "CSE") {
            courseInfo.textContent = "B.Tech CSE - 4 years, 60 seats";
        } else if (courseSelect.value === "IT") {
            courseInfo.textContent = "B.Tech IT - 4 years, 60 seats";
        } else if (courseSelect.value === "ECE") {
            courseInfo.textContent = "B.Tech ECE - 4 years, 60 seats";
        } else if (courseSelect.value === "ME") {
            courseInfo.textContent = "B.Tech Mechanical - 4 years, 40 seats";
        } else if (courseSelect.value === "CE") {
            courseInfo.textContent = "B.Tech Civil - 4 years, 40 seats";
        } else {
            courseInfo.textContent = "";
        }
    });

    // submit event (validation before sending to PHP)
    admissionForm.addEventListener("submit", function (e) {

        var studentName = document.getElementById("studentName").value.trim();
        var rollNumber = document.getElementById("rollNumber").value.trim();
        var email = document.getElementById("email").value.trim();
        var mobile = document.getElementById("mobile").value.trim();
        var gender = document.querySelector('input[name="gender"]:checked');
        var course = courseSelect.value;
        var address = document.getElementById("address").value.trim();

        var valid = true;

        if (studentName === "") {
            setError("nameError", "Please enter your full name.");
            valid = false;
        } else if (!isValidName(studentName)) {
            setError("nameError", "Name can only have letters and spaces.");
            valid = false;
        } else {
            setError("nameError", "");
        }

        if (rollNumber === "") {
            setError("rollError", "Please enter your roll number.");
            valid = false;
        } else if (!/^[A-Za-z0-9]+$/.test(rollNumber)) {
            setError("rollError", "Roll number can only have letters and numbers.");
            valid = false;
        } else {
            setError("rollError", "");
        }

        if (email === "") {
            setError("emailError", "Please enter your email address.");
            valid = false;
        } else if (!isValidEmail(email)) {
            setError("emailError", "Email format is not correct (example: name@gmail.com).");
            valid = false;
        } else {
            setError("emailError", "");
        }

        if (mobile === "") {
            setError("mobileError", "Please enter your mobile number.");
            valid = false;
        } else if (!isValidMobile(mobile)) {
            setError("mobileError", "Mobile number must have exactly 10 digits.");
            valid = false;
        } else {
            setError("mobileError", "");
        }

        if (gender === null) {
            setError("genderError", "Please select your gender.");
            valid = false;
        } else {
            setError("genderError", "");
        }

        if (course === "") {
            setError("courseError", "Please select a course.");
            valid = false;
        } else {
            setError("courseError", "");
        }

        if (address === "") {
            setError("addressError", "Please enter your address.");
            valid = false;
        } else {
            setError("addressError", "");
        }

        // if everything is correct the form is sent to process_admission.php
        // if there are errors, stop the form and show the messages
        if (!valid) {
            e.preventDefault();
            showMessage("formMessage", "Please correct the errors shown above.", "error");
        }
    });

    // reset button - clear values and also the messages
    admissionForm.addEventListener("reset", function () {
        setError("nameError", "");
        setError("rollError", "");
        setError("emailError", "");
        setError("mobileError", "");
        setError("genderError", "");
        setError("courseError", "");
        setError("addressError", "");
        hideMessage("formMessage");
        courseInfo.textContent = "";
        // the character counter must also go back to 0
        setTimeout(function () {
            document.getElementById("address").dispatchEvent(new Event("input"));
        }, 0);
    });
}
