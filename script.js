const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const priorityInput = document.getElementById("priority");

const totalEl = document.getElementById("total");
const activeEl = document.getElementById("active");
const completedEl = document.getElementById("completed");
const dateEl = document.getElementById("date");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");

let tasks = JSON.parse(localStorage.getItem("modernTasks")) || [];
let currentFilter = "all";

dateEl.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
});

if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
}

function toggleTheme() {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        localStorage.setItem("theme", "light");
    } else {
        localStorage.setItem("theme", "dark");
    }
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Write a task first!");
        return;
    }

    tasks.push({
        text: text,
        priority: priorityInput.value,
        done: false
    });

    taskInput.value = "";

    saveTasks();
    displayTasks();
}

function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "completed") return task.done;
        return true;
    });

    filteredTasks.forEach((task) => {
        let realIndex = tasks.indexOf(task);

        let li = document.createElement("li");

        if (task.done) {
            li.classList.add("done");
        }

        li.innerHTML = `
            <div class="task-left">
                <div class="check" onclick="toggleTask(${realIndex})"></div>

                <div>
                    <div class="task-text">${task.text}</div>
                    <div class="priority ${task.priority}">${task.priority}</div>
                </div>
            </div>

            <div class="actions">
                <button onclick="editTask(${realIndex})">✎</button>
                <button onclick="deleteTask(${realIndex})">🗑</button>
            </div>
        `;

        taskList.appendChild(li);
    });

    updateStats();
}

function toggleTask(index) {
    tasks[index].done = !tasks[index].done;
    saveTasks();
    displayTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

function editTask(index) {
    let newText = prompt("Edit your task:", tasks[index].text);

    if (newText !== null && newText.trim() !== "") {
        tasks[index].text = newText.trim();
        saveTasks();
        displayTasks();
    }
}

function clearAll() {
    if (confirm("Delete all tasks?")) {
        tasks = [];
        saveTasks();
        displayTasks();
    }
}

function setFilter(filter) {
    currentFilter = filter;

    allBtn.classList.remove("active");
    activeBtn.classList.remove("active");
    completedBtn.classList.remove("active");

    if (filter === "all") allBtn.classList.add("active");
    if (filter === "active") activeBtn.classList.add("active");
    if (filter === "completed") completedBtn.classList.add("active");

    displayTasks();
}

function updateStats() {
    let total = tasks.length;
    let completed = tasks.filter(task => task.done).length;
    let active = total - completed;

    totalEl.textContent = total;
    activeEl.textContent = active;
    completedEl.textContent = completed;

    let percent = 0;

    if (total > 0) {
        percent = Math.round((completed / total) * 100);
    }

    progressFill.style.width = percent + "%";
    progressText.textContent = percent + "%";
}

function saveTasks() {
    localStorage.setItem("modernTasks", JSON.stringify(tasks));
}

taskInput.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

displayTasks();