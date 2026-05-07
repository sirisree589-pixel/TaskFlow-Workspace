const projectStorage =
    JSON.parse(localStorage.getItem("projectStorage")) || [];

const taskStorage =
    JSON.parse(localStorage.getItem("taskStorage")) || [];


displayProjects();
displayTaskCards();
refreshDashboard();


function createProjectArea() {

    const projectField =
        document.getElementById("projectTitle");

    const projectValue =
        projectField.value.trim();

    if (projectValue === "") {

        alert("Project name cannot be empty");
        return;
    }

    projectStorage.push(projectValue);

    localStorage.setItem(
        "projectStorage",
        JSON.stringify(projectStorage)
    );

    displayProjects();

    projectField.value = "";
}



function displayProjects() {

    const projectBox =
        document.getElementById("projectDisplay");

    projectBox.innerHTML = "";

    for (let i = 0; i < projectStorage.length; i++) {

        const projectItem =
            document.createElement("li");

        projectItem.innerText =
            projectStorage[i];

        projectBox.appendChild(projectItem);
    }
}



function createWorkItem() {

    const taskField =
        document.getElementById("taskTitle");

    const memberField =
        document.getElementById("memberInput");

    const dateField =
        document.getElementById("deadlineInput");

    const priorityField =
        document.getElementById("priorityInput");


    const taskValue =
        taskField.value.trim();

    const memberValue =
        memberField.value.trim();

    const dateValue =
        dateField.value;

    const priorityValue =
        priorityField.value;


    if (
        taskValue === "" ||
        memberValue === "" ||
        dateValue === ""
    ) {

        alert("Please complete all task details");
        return;
    }


    const taskData = {

        uniqueId: Date.now(),

        taskName: taskValue,

        assignedUser: memberValue,

        dueDate: dateValue,

        taskPriority: priorityValue,

        currentStatus: "Pending"
    };


    taskStorage.push(taskData);


    localStorage.setItem(
        "taskStorage",
        JSON.stringify(taskStorage)
    );


    displayTaskCards();

    refreshDashboard();

    clearAllInputs();
}



function displayTaskCards() {

    const taskBoard =
        document.getElementById("taskDisplay");

    taskBoard.innerHTML = "";


    for (let i = 0; i < taskStorage.length; i++) {

        const singleTask = taskStorage[i];

        const card =
            document.createElement("div");

        card.classList.add("taskCard");


        card.innerHTML = `

            <h3>${singleTask.taskName}</h3>

            <p>
                <strong>Assigned To:</strong>
                ${singleTask.assignedUser}
            </p>

            <p>
                <strong>Deadline:</strong>
                ${singleTask.dueDate}
            </p>

            <p>
                <strong>Priority:</strong>
                ${singleTask.taskPriority}
            </p>

            <p class="statusText">
                Status:
                ${singleTask.currentStatus}
            </p>

            <button onclick="updateTaskProgress(${singleTask.uniqueId})">
                Change Status
            </button>

            <button onclick="removeTask(${singleTask.uniqueId})">
                Remove
            </button>
        `;

        taskBoard.appendChild(card);
    }
}



function updateTaskProgress(taskId) {

    for (let i = 0; i < taskStorage.length; i++) {

        if (taskStorage[i].uniqueId === taskId) {

            if (taskStorage[i].currentStatus === "Pending") {

                taskStorage[i].currentStatus =
                    "In Progress";
            }

            else if (
                taskStorage[i].currentStatus ===
                "In Progress"
            ) {

                taskStorage[i].currentStatus =
                    "Completed";
            }

            else {

                taskStorage[i].currentStatus =
                    "Pending";
            }
        }
    }


    localStorage.setItem(
        "taskStorage",
        JSON.stringify(taskStorage)
    );

    displayTaskCards();

    refreshDashboard();
}



function removeTask(taskId) {

    const updatedTasks =
        taskStorage.filter(
            task => task.uniqueId !== taskId
        );

    taskStorage.length = 0;

    for (let i = 0; i < updatedTasks.length; i++) {

        taskStorage.push(updatedTasks[i]);
    }


    localStorage.setItem(
        "taskStorage",
        JSON.stringify(taskStorage)
    );


    displayTaskCards();

    refreshDashboard();
}



function refreshDashboard() {

    const totalTaskCount =
        taskStorage.length;

    let completedCount = 0;

    let pendingCount = 0;


    for (let i = 0; i < taskStorage.length; i++) {

        if (
            taskStorage[i].currentStatus ===
            "Completed"
        ) {

            completedCount++;
        }

        else {

            pendingCount++;
        }
    }


    document.getElementById("totalTasks")
        .innerText = totalTaskCount;

    document.getElementById("completedTasks")
        .innerText = completedCount;

    document.getElementById("pendingTasks")
        .innerText = pendingCount;
}



function clearAllInputs() {

    document.getElementById("taskTitle").value = "";

    document.getElementById("memberInput").value = "";

    document.getElementById("deadlineInput").value = "";
}