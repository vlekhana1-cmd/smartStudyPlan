// ==========================================
// SMART STUDY PLANNER
// ==========================================


// ==========================================
// ADD SUBJECT
// ==========================================

function addSubject() {

    let subject =
        document.getElementById("subject").value.trim();

    let difficulty =
        document.getElementById("difficulty").value;


    if (subject === "") {

        alert("Please enter a subject");

        return;
    }


    let list =
        document.getElementById("subjectList");


    let item =
        document.createElement("li");


    let difficultyText;


    if (difficulty == 1) {

        difficultyText = "Easy";

    }
    else if (difficulty == 2) {

        difficultyText = "Medium";

    }
    else {

        difficultyText = "Hard";

    }


    item.innerHTML =

        "<span>" +
        subject +
        " - " +
        difficultyText +
        "</span>" +

        "<button class='complete-btn' " +

        "onclick='completeSubject(this)'>" +

        "Mark Completed" +

        "</button>";


    item.className = "subject-item";


    list.appendChild(item);


    document.getElementById("subject").value = "";


    updateDashboard();

}


// ==========================================
// COMPLETE SUBJECT
// ==========================================

function completeSubject(button) {

    button.innerText = "✓ Completed";

    button.disabled = true;

    button.parentElement.classList.add("completed");


    updateProgress();

    updateDashboard();

    generateDailySchedule();

}


// ==========================================
// UPDATE PROGRESS
// ==========================================

function updateProgress() {

    let subjects =

        document.querySelectorAll(
            "#subjectList li"
        );


    let completed =

        document.querySelectorAll(
            "#subjectList li.completed"
        );


    let progress = 0;


    if (subjects.length > 0) {

        progress =

            (completed.length /
                subjects.length) * 100;

    }


    document.getElementById(
        "progressText"
    ).innerText =

        Math.round(progress) + "%";


    document.getElementById(
        "progressBar"
    ).style.width =

        progress + "%";


    generateRecommendation();

}


// ==========================================
// SMART RECOMMENDATION
// ==========================================

function generateRecommendation() {

    let examDate =

        document.getElementById(
            "examDate"
        ).value;


    let recommendation =

        document.getElementById(
            "recommendation"
        );


    if (examDate === "") {

        recommendation.innerHTML =

            "💡 Add your exam date to receive smart recommendations.";

        return;
    }


    let today = new Date();

    let exam = new Date(examDate);


    let difference =

        exam - today;


    let days =

        Math.ceil(

            difference /
            (1000 * 60 * 60 * 24)

        );


    let subjects =

        document.querySelectorAll(
            "#subjectList li"
        );


    let incompleteSubjects = [];


    subjects.forEach(function(subject) {

        if (
            !subject.classList.contains(
                "completed"
            )
        ) {

            incompleteSubjects.push(
                subject.innerText
            );

        }

    });


    if (
        days <= 3 &&
        incompleteSubjects.length > 0
    ) {

        recommendation.innerHTML =

            "🚨 <strong>Urgent:</strong> " +

            "Your exam is very close. " +

            "Focus on your remaining subjects.";

    }

    else if (
        days <= 7 &&
        incompleteSubjects.length > 0
    ) {

        recommendation.innerHTML =

            "⚠️ <strong>Focus Recommended:</strong> " +

            "Your exam is approaching. " +

            "Give extra time to unfinished subjects.";

    }

    else if (
        incompleteSubjects.length === 0 &&
        subjects.length > 0
    ) {

        recommendation.innerHTML =

            "🎉 <strong>Excellent!</strong> " +

            "You have completed all your subjects. " +

            "Use the remaining time for revision and practice.";

    }

    else {

        recommendation.innerHTML =

            "💡 <strong>Good Progress:</strong> " +

            "Continue following your study plan consistently.";

    }

}


// ==========================================
// CALCULATE STUDY PLAN
// ==========================================

function calculatePlan() {

    let examDate =

        document.getElementById(
            "examDate"
        ).value;


    let studyHours =

        Number(
            document.getElementById(
                "studyHours"
            ).value
        );


    if (
        examDate === "" ||
        studyHours === 0
    ) {

        alert(
            "Please enter exam date and study hours"
        );

        return;
    }


    let today = new Date();

    let exam = new Date(examDate);


    let difference =

        exam - today;


    let days =

        Math.ceil(

            difference /
            (1000 * 60 * 60 * 24)

        );


    if (days <= 0) {

        alert(
            "Please select a future exam date"
        );

        return;
    }


    let totalHours =

        days * studyHours;


    let subjects =

        document.querySelectorAll(
            "#subjectList li"
        );


    if (subjects.length === 0) {

        alert(
            "Please add at least one subject"
        );

        return;
    }


    let totalPriority = 0;


    subjects.forEach(function(subject) {

        if (
            subject.classList.contains(
                "completed"
            )
        ) {

            return;
        }


        let text =
            subject.innerText;


        if (
            text.includes("Hard")
        ) {

            totalPriority += 3;

        }

        else if (
            text.includes("Medium")
        ) {

            totalPriority += 2;

        }

        else {

            totalPriority += 1;

        }

    });


    let result =

        "<h2>🎯 Smart Study Plan</h2>";


    result +=

        "<p>Days remaining: " +
        days +
        "</p>";


    result +=

        "<p>Total available study hours: " +
        totalHours +
        "</p>";


    if (totalPriority === 0) {

        result +=

            "<p>🎉 All subjects are completed!</p>";

    }

    else {

        subjects.forEach(function(subject) {

            if (
                subject.classList.contains(
                    "completed"
                )
            ) {

                return;

            }


            let text =
                subject.innerText;


            let priority;


            if (
                text.includes("Hard")
            ) {

                priority = 3;

            }

            else if (
                text.includes("Medium")
            ) {

                priority = 2;

            }

            else {

                priority = 1;

            }


            let allocatedHours =

                (priority /
                    totalPriority) *
                totalHours;


            result +=

                "<p>" +

                text.split(" - ")[0] +

                " → " +

                allocatedHours.toFixed(1) +

                " hours" +

                "</p>";

        });

    }


    document.getElementById(
        "planResult"
    ).innerHTML = result;


    updateDashboard();

    generateDailySchedule();

    updateProgress();

}


// ==========================================
// SMART DAILY SCHEDULE
// ==========================================

function generateDailySchedule() {

    let examDate =

        document.getElementById(
            "examDate"
        ).value;


    let studyHours =

        Number(
            document.getElementById(
                "studyHours"
            ).value
        );


    let schedule =

        document.getElementById(
            "dailySchedule"
        );


    if (
        examDate === "" ||
        studyHours === 0
    ) {

        return;

    }


    let today = new Date();

    let exam = new Date(examDate);


    let difference =

        exam - today;


    let days =

        Math.ceil(

            difference /
            (1000 * 60 * 60 * 24)

        );


    let subjects =

        document.querySelectorAll(
            "#subjectList li"
        );


    if (subjects.length === 0) {

        return;

    }


    let incompleteSubjects =

        document.querySelectorAll(
            "#subjectList li:not(.completed)"
        );


    if (
        incompleteSubjects.length === 0
    ) {

        schedule.innerHTML =

            "<h2>🎉 All Subjects Completed!</h2>" +

            "<p>" +

            "Great work! Use your remaining " +

            "time for revision and practice." +

            "</p>";

        return;

    }


    let studyList = [];


    incompleteSubjects.forEach(
        function(subject) {

            let text =
                subject.innerText;


            let subjectName =
                text.split(" - ")[0];


            let priority = 1;


            if (
                text.includes("Hard")
            ) {

                priority = 3;

            }

            else if (
                text.includes("Medium")
            ) {

                priority = 2;

            }


            for (
                let i = 0;
                i < priority;
                i++
            ) {

                studyList.push(
                    subjectName
                );

            }

        }
    );


    let result =

        "<h2>📅 Smart Daily Schedule</h2>";


    let subjectIndex = 0;


    for (
        let day = 1;
        day <= days;
        day++
    ) {

        result +=

            "<div class='plan-item'>";


        result +=

            "<h3>Day " +
            day +
            "</h3>";


        for (
            let hour = 1;
            hour <= studyHours;
            hour++
        ) {

            let subjectName =

                studyList[
                    subjectIndex %
                    studyList.length
                ];


            result +=

                "<p>⏰ " +

                hour +

                ":00 - " +

                (hour + 1) +

                ":00 → " +

                subjectName +

                "</p>";


            subjectIndex++;

        }


        result += "</div>";

    }


    schedule.innerHTML = result;

}


// ==========================================
// UPDATE DASHBOARD
// ==========================================

function updateDashboard() {

    let examDate =

        document.getElementById(
            "examDate"
        ).value;


    let studyHours =

        Number(
            document.getElementById(
                "studyHours"
            ).value
        );


    let subjects =

        document.querySelectorAll(
            "#subjectList li"
        );


    document.getElementById(
        "totalSubjects"
    ).innerText =

        subjects.length;


    if (
        examDate === "" ||
        studyHours === 0
    ) {

        return;

    }


    let today = new Date();

    let exam = new Date(examDate);


    let difference =

        exam - today;


    let days =

        Math.ceil(

            difference /
            (1000 * 60 * 60 * 24)

        );


    if (days < 0) {

        days = 0;

    }


    let totalHours =

        days * studyHours;


    document.getElementById(
        "daysLeft"
    ).innerText = days;


    document.getElementById(
        "dailyHours"
    ).innerText =

        studyHours + " hrs";


    document.getElementById(
        "totalHours"
    ).innerText =

        totalHours + " hrs";

}


// ==========================================
// AUTO UPDATE WHEN INPUT CHANGES
// ==========================================

document.getElementById(
    "examDate"
).addEventListener(
    "change",
    function() {

        updateDashboard();

        generateRecommendation();

    }
);


document.getElementById(
    "studyHours"
).addEventListener(
    "input",
    function() {

        updateDashboard();

    }
);