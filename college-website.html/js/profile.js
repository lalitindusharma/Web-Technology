// profile.js - view and edit student profile

var profileStudent = checkSession();
var editForm = document.getElementById("editForm");
var profileView = document.getElementById("profileView");

// show the profile details on the page (reads the latest saved data)
function showProfile() {
    var allStudents = getStudents();
    var saved = allStudents.find(s => s.roll === profileStudent.roll);
    if (saved === undefined) {
        saved = profileStudent;
    }

    document.getElementById("vName").textContent = saved.name;
    document.getElementById("vRoll").textContent = saved.roll;
    document.getElementById("vEmail").textContent = saved.email;
    document.getElementById("vMobile").textContent = saved.mobile;
    document.getElementById("vBranch").textContent = saved.branch;
    document.getElementById("vSemester").textContent = saved.semester;
}

if (profileStudent !== null) {
    showProfile();

    var editBtn = document.getElementById("editBtn");
    var cancelBtn = document.getElementById("cancelBtn");

    // Edit Profile button - show the form with current values
    editBtn.addEventListener("click", function () {
        document.getElementById("editName").value = profileStudent.name;
        document.getElementById("editEmail").value = profileStudent.email;
        document.getElementById("editMobile").value = profileStudent.mobile;
        setError("editNameError", "");
        setError("editEmailError", "");
        setError("editMobileError", "");
        hideMessage("profileMessage");
        profileView.classList.add("hidden");
        editForm.classList.remove("hidden");
    });

    cancelBtn.addEventListener("click", function () {
        editForm.classList.add("hidden");
        profileView.classList.remove("hidden");
    });

    editForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var newName = document.getElementById("editName").value.trim();
        var newEmail = document.getElementById("editEmail").value.trim().toLowerCase();
        var newMobile = document.getElementById("editMobile").value.trim();
        var valid = true;

        if (newName === "") {
            setError("editNameError", "Name is required.");
            valid = false;
        } else if (!isValidName(newName)) {
            setError("editNameError", "Name can only have letters and spaces.");
            valid = false;
        } else {
            setError("editNameError", "");
        }

        if (newEmail === "") {
            setError("editEmailError", "Email is required.");
            valid = false;
        } else if (!isValidEmail(newEmail)) {
            setError("editEmailError", "Email format is not correct.");
            valid = false;
        } else {
            setError("editEmailError", "");
        }

        if (newMobile === "") {
            setError("editMobileError", "Mobile number is required.");
            valid = false;
        } else if (!isValidMobile(newMobile)) {
            setError("editMobileError", "Mobile number must have exactly 10 digits.");
            valid = false;
        } else {
            setError("editMobileError", "");
        }

        if (!valid) {
            return;
        }

        var allStudents = getStudents();

        // email should not be used by some other student
        var emailUsed = allStudents.filter(s => s.email.toLowerCase() === newEmail && s.roll !== profileStudent.roll);
        if (emailUsed.length > 0) {
            setError("editEmailError", "This email is already used by another student.");
            return;
        }

        // update the saved record
        var record = allStudents.find(s => s.roll === profileStudent.roll);
        record.name = newName;
        record.email = newEmail;
        record.mobile = newMobile;
        saveStudents(allStudents);

        // update the session also
        profileStudent.name = newName;
        profileStudent.email = newEmail;
        profileStudent.mobile = newMobile;
        sessionStorage.setItem("loggedInStudent", JSON.stringify(profileStudent));

        // show the new details without reloading the page
        showProfile();
        editForm.classList.add("hidden");
        profileView.classList.remove("hidden");
        showMessage("profileMessage", "Profile updated successfully.", "success");
    });
}
