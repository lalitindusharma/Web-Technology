// calculator.js - marks calculator on the student portal

var calcBtn = document.getElementById("calcBtn");
var clearBtn = document.getElementById("clearBtn");
var subjectNames = ["Mathematics", "Data Structures", "Web Technology", "Database Systems", "English"];

// grade is decided using the percentage
function getGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 50) {
        return "D";
    } else {
        return "F (Fail)";
    }
}

calcBtn.addEventListener("click", function () {
    var total = 0;

    for (var i = 1; i <= 5; i++) {
        var value = document.getElementById("marks" + i).value.trim();

        if (value === "") {
            showMessage("result", "Please enter marks for all five subjects.", "error");
            return;
        }

        var marks = Number(value);

        if (isNaN(marks) || marks < 0 || marks > 100) {
            showMessage("result", "Marks of " + subjectNames[i - 1] + " must be between 0 and 100.", "error");
            return;
        }

        total = total + marks;
    }

    var percentage = (total / 500) * 100;
    var grade = getGrade(percentage);

    showMessage("result", "", "success");
    document.getElementById("result").innerHTML =
        "Total Marks: " + total + " / 500<br>" +
        "Percentage: " + percentage.toFixed(2) + "%<br>" +
        "Grade: " + grade;
});

clearBtn.addEventListener("click", function () {
    for (var i = 1; i <= 5; i++) {
        document.getElementById("marks" + i).value = "";
    }
    hideMessage("result");
});
