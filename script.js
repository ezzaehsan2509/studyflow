const welcomeScreen = document.getElementById("welcomeScreen");
const plannerApp = document.getElementById("plannerApp");
const getStartedBtn = document.getElementById("getStartedBtn");

const taskInput = document.getElementById("taskInput");
const descriptionInput = document.getElementById("descriptionInput");
const subjectInput = document.getElementById("subjectInput");
const dateInput = document.getElementById("dateInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("studyflowTasks")) || [];
let currentFilter = "all";

// Welcome Screen

getStartedBtn.addEventListener("click", () => {
    welcomeScreen.hidden = true;
    plannerApp.hidden = false;
    window.scrollTo(0, 0);
});

// Save Tasks

function saveTasks() {
    localStorage.setItem("studyflowTasks", JSON.stringify(tasks));
}

// Dashboard Statistics

function updateDashboard() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
    document.getElementById("progress").textContent = percentage + "%";
}

// Display Tasks

function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {

        if (currentFilter === "pending") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "No tasks found.";
        emptyMessage.style.color = "#aaaabd";

        taskList.appendChild(emptyMessage);
    }

    filteredTasks.forEach(task => {

        const index = tasks.indexOf(task);

        const taskCard = document.createElement("div");

        taskCard.className = task.completed
            ? "task-card completed"
            : "task-card";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent =
            task.description || "No description";

        const subject = document.createElement("p");
        subject.textContent = "Subject: " + task.subject;

        const deadline = document.createElement("p");
        deadline.textContent =
            "Deadline: " + (task.date || "Not set");

        details.append(
            title,
            description,
            subject,
            deadline
        );

        const actions = document.createElement("div");

        const completeBtn = document.createElement("button");

        completeBtn.textContent = task.completed
            ? "Undo"
            : "Complete";

        completeBtn.addEventListener("click", () => {
            toggleTask(index);
        });

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTask(index);
        });

        actions.append(completeBtn, deleteBtn);

        taskCard.append(details, actions);

        taskList.appendChild(taskCard);
    });

    updateDashboard();
}

// Add Task

function addTask() {

    const title = taskInput.value.trim();
    const description = descriptionInput.value.trim();
    const subject = subjectInput.value;
    const date = dateInput.value;

    if (!title || !subject) {
        alert("Please enter a task title and select a subject.");
        return;
    }

    tasks.push({
        title,
        description,
        subject,
        date,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
    descriptionInput.value = "";
    subjectInput.value = "";
    dateInput.value = "";
}

// Complete or Undo Task

function toggleTask(index) {

    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

// Delete Task

function deleteTask(index) {

    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}

// Task Filters

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        displayTasks();
    });

});

// Add Task Button

addTaskBtn.addEventListener("click", addTask);

// Initial Display

displayTasks();