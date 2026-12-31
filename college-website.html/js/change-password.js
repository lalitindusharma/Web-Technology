// change-password.js - change password of the logged in student

var changeStudent = checkSession();
var changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click", function () {
    var currentPass = document.getElementById("currentPassword").value;
    var newPass = document.getElementById("newPassword").value;
    var confirmPass = document.getElementById("confirmNewPassword").value;

    if (currentPass === "" || newPass === "" || confirmPass === "") {
        showMessage("changeMessage", "Please fill all the fields.", "error");
        return;
    }

    var allStudents = getStudents();
    var record = allStudents.find(s => s.roll === changeStudent.roll);

    if (record === undefined || record.password !== currentPass) {
        showMessage("changeMessage", "Current password is not correct.", "error");
        return;
    }
    if (newPass.length < 6) {
        showMessage("changeMessage", "New password must be at least 6 characters.", "error");
        return;
    }
    if (newPass !== confirmPass) {
        showMessage("changeMessage", "New password and confirm password do not match.", "error");
        return;
    }
    if (newPass === currentPass) {
        showMessage("changeMessage", "New password must be different from the current password.", "error");
        return;
    }

    record.password = newPass;
    saveStudents(allStudents);

    document.getElementById("currentPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmNewPassword").value = "";
    showMessage("changeMessage", "Password changed successfully.", "success");
});
