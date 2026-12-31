// script.js - common code used on all pages

// predefined student records (array of objects)
var students = [
    {
        roll: "CS101",
        password: "cs101pass",
        name: "Aarav Sharma",
        email: "aarav@example.com",
        mobile: "9876543210",
        branch: "CSE",
        semester: "3rd",
        gender: "Male"
    },
    {
        roll: "CS102",
        password: "cs102pass",
        name: "Riya Gupta",
        email: "riya@example.com",
        mobile: "9876500001",
        branch: "CSE",
        semester: "3rd",
        gender: "Female"
    },
    {
        roll: "IT103",
        password: "it103pass",
        name: "Kabir Singh",
        email: "kabir@example.com",
        mobile: "9876500002",
        branch: "IT",
        semester: "3rd",
        gender: "Male"
    }
];

// get all students from localStorage
// (the first time, the predefined students are saved there)
function getStudents() {
    var data = localStorage.getItem("students");
    if (data === null) {
        localStorage.setItem("students", JSON.stringify(students));
        return students;
    }
    return JSON.parse(data);
}

function saveStudents(list) {
    localStorage.setItem("students", JSON.stringify(list));
}

// get the logged in student from sessionStorage
function getLoggedInStudent() {
    var data = sessionStorage.getItem("loggedInStudent");
    if (data === null) {
        return null;
    }
    return JSON.parse(data);
}

// used on protected pages - sends the visitor to login if there is no session
function checkSession() {
    var loggedIn = getLoggedInStudent();
    if (loggedIn === null) {
        window.location.href = "login.html";
        return null;
    }
    return loggedIn;
}

function logoutStudent() {
    var sure = confirm("Are you sure you want to logout?");
    if (sure) {
        sessionStorage.removeItem("loggedInStudent");
        sessionStorage.removeItem("justLoggedIn");
        window.location.href = "login.html";
    }
}


// ---------- dark / light mode ----------
var themeBtn = document.getElementById("themeBtn");

function updateThemeButton() {
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light Mode";
    } else {
        themeBtn.textContent = "Dark Mode";
    }
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
updateThemeButton();

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
    updateThemeButton();
});


// ---------- mobile menu ----------
var menuBtn = document.getElementById("menuBtn");
var navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});


// ---------- show / hide password buttons ----------
var showButtons = document.querySelectorAll(".show-btn");

showButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        var box = document.getElementById(btn.dataset.target);
        if (box.type === "password") {
            box.type = "text";
            btn.textContent = "Hide";
        } else {
            box.type = "password";
            btn.textContent = "Show";
        }
    });
});


// ---------- character counter ----------
var countedBoxes = document.querySelectorAll(".counted");

countedBoxes.forEach(function (box) {
    var counter = document.getElementById(box.id + "Count");

    function updateCount() {
        counter.textContent = box.value.length + " / " + box.maxLength + " characters";
    }

    updateCount();
    box.addEventListener("input", updateCount);
});


// ---------- cards change look on mouseover ----------
var allCards = document.querySelectorAll(".card");

allCards.forEach(function (card) {
    card.addEventListener("mouseover", function () {
        card.classList.add("highlight");
    });
    card.addEventListener("mouseout", function () {
        card.classList.remove("highlight");
    });
});


// ---------- current date and time (home page) ----------
var dateTimeBox = document.getElementById("dateTime");

function showDateTime() {
    var now = new Date();
    dateTimeBox.textContent = now.toDateString() + " | " + now.toLocaleTimeString();
}

if (dateTimeBox) {
    showDateTime();
    setInterval(showDateTime, 1000);
}


// ---------- show / hide more college information (home page) ----------
var infoBtn = document.getElementById("infoBtn");
var moreInfo = document.getElementById("moreInfo");

if (infoBtn) {
    infoBtn.addEventListener("click", function () {
        moreInfo.classList.toggle("hidden");
        if (moreInfo.classList.contains("hidden")) {
            infoBtn.textContent = "Show More Information";
        } else {
            infoBtn.textContent = "Hide Information";
        }
    });
}


// ---------- photo gallery (click image to view larger) ----------
var lightbox = document.getElementById("lightbox");

if (lightbox) {
    var bigImage = document.getElementById("bigImage");
    var closeLightbox = document.getElementById("closeLightbox");
    var galleryImages = document.querySelectorAll(".gallery img");

    galleryImages.forEach(function (img) {
        img.addEventListener("click", function () {
            bigImage.src = img.src;
            bigImage.alt = img.alt;
            lightbox.style.display = "flex";
        });
    });

    closeLightbox.addEventListener("click", function () {
        lightbox.style.display = "none";
    });

    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });
}


// ---------- back to top button ----------
var topBtn = document.createElement("button");
topBtn.id = "topBtn";
topBtn.textContent = "Back to Top";
document.body.appendChild(topBtn);

window.addEventListener("scroll", function () {
    if (window.scrollY > 200) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});


// ---------- logout button (only on protected pages) ----------
var logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", logoutStudent);

    // auto logout after 5 minutes without any activity
    var inactiveTime = 5 * 60 * 1000;
    var logoutTimer;

    function startTimer() {
        clearTimeout(logoutTimer);
        logoutTimer = setTimeout(function () {
            sessionStorage.removeItem("loggedInStudent");
            sessionStorage.removeItem("justLoggedIn");
            alert("You were inactive for 5 minutes, so you have been logged out.");
            window.location.href = "login.html";
        }, inactiveTime);
    }

    startTimer();
    document.addEventListener("mousemove", startTimer);
    document.addEventListener("keydown", startTimer);
    document.addEventListener("click", startTimer);
}
