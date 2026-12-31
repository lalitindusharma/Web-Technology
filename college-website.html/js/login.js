// login.js - student login using JavaScript events (no form submit)

var usernameBox = document.getElementById("username");
var passwordBox = document.getElementById("password");
var rememberBox = document.getElementById("rememberMe");
var loginBtn = document.getElementById("loginBtn");

var failedAttempts = 0;
var maxAttempts = 3;
var lockSeconds = 30;

// Remember Me - fill the saved roll number / email when page opens
var savedUser = localStorage.getItem("rememberedUser");
if (savedUser !== null) {
    usernameBox.value = savedUser;
    rememberBox.checked = true;
}

// disable the login button for some time after too many wrong attempts
function lockLogin() {
    var secondsLeft = lockSeconds;
    loginBtn.disabled = true;
    showMessage("loginMessage", "Too many failed attempts. Try again after " + secondsLeft + " seconds.", "error");

    var countdown = setInterval(function () {
        secondsLeft--;
        if (secondsLeft <= 0) {
            clearInterval(countdown);
            loginBtn.disabled = false;
            failedAttempts = 0;
            showMessage("loginMessage", "You can try to login again now.", "success");
        } else {
            showMessage("loginMessage", "Too many failed attempts. Try again after " + secondsLeft + " seconds.", "error");
        }
    }, 1000);
}

loginBtn.addEventListener("click", function () {
    const username = usernameBox.value.trim();
    const password = passwordBox.value;

    if (username === "" || password === "") {
        showMessage("loginMessage", "Please enter both roll number/email and password.", "error");
        return;
    }

    const allStudents = getStudents();

    // find the student using roll number or email
    const student = allStudents.find(s =>
        (s.roll.toLowerCase() === username.toLowerCase() || s.email.toLowerCase() === username.toLowerCase())
        && s.password === password
    );

    if (student) {
        // save session details (password is not saved in the session)
        const sessionData = {
            roll: student.roll,
            name: student.name,
            email: student.email,
            mobile: student.mobile,
            branch: student.branch,
            semester: student.semester,
            gender: student.gender
        };
        sessionStorage.setItem("loggedInStudent", JSON.stringify(sessionData));
        sessionStorage.setItem("justLoggedIn", "yes");

        if (rememberBox.checked) {
            localStorage.setItem("rememberedUser", username);
        } else {
            localStorage.removeItem("rememberedUser");
        }

        failedAttempts = 0;
        showMessage("loginMessage", "Login successful! Opening your portal...", "success");
        setTimeout(function () {
            window.location.href = "student-portal.html";
        }, 800);
    } else {
        failedAttempts++;
        if (failedAttempts >= maxAttempts) {
            lockLogin();
        } else {
            var left = maxAttempts - failedAttempts;
            showMessage("loginMessage", "Invalid roll number/email or password. Attempts left: " + left, "error");
        }
    }
});

// pressing Enter in the password box also clicks the login button
passwordBox.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && !loginBtn.disabled) {
        loginBtn.click();
    }
});
