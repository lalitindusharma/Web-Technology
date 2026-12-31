// portal.js - student portal (dashboard)

var portalStudent = checkSession();

function showStorageInfo() {
    document.getElementById("sessionInfo").textContent = sessionStorage.getItem("loggedInStudent");
    var theme = localStorage.getItem("theme");
    if (theme === null) {
        theme = "not saved yet (light mode is default)";
    }
    document.getElementById("themeInfo").textContent = theme;
    document.getElementById("countInfo").textContent = getStudents().length;
}

if (portalStudent !== null) {
    var firstName = portalStudent.name.split(" ")[0];
    document.getElementById("welcomeMsg").textContent = "Welcome, " + firstName + "!";

    document.getElementById("pName").textContent = portalStudent.name;
    document.getElementById("pRoll").textContent = portalStudent.roll;
    document.getElementById("pEmail").textContent = portalStudent.email;
    document.getElementById("pMobile").textContent = portalStudent.mobile;
    document.getElementById("pBranch").textContent = portalStudent.branch;
    document.getElementById("pSemester").textContent = portalStudent.semester;

    // welcome notification - only shown right after login
    if (sessionStorage.getItem("justLoggedIn") === "yes") {
        var note = document.getElementById("notification");
        note.textContent = "Hello " + firstName + ", you have logged in successfully.";
        note.style.display = "block";
        setTimeout(function () {
            note.style.display = "none";
        }, 4000);
        sessionStorage.removeItem("justLoggedIn");
    }

    showStorageInfo();
    // update the storage box when the theme button is clicked
    document.getElementById("themeBtn").addEventListener("click", showStorageInfo);
}
