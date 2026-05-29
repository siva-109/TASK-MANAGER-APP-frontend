const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");
const filterInput = document.getElementById("filterInput");
const progressBar = document.getElementById("progressBar");

const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateProgress() {

  const completed = tasks.filter(task => task.completed).length;

  const percent =
    tasks.length === 0
      ? 0
      : (completed / tasks.length) * 100;

  progressBar.style.width = `${percent}%`;
}

function renderTasks(taskArray = tasks) {

  taskList.innerHTML = "";

  taskArray.forEach(task => {

    const div = document.createElement("div");

    div.classList.add("task");

    if (task.completed) {
      div.classList.add("completed");
    }

    div.innerHTML = `
      <div class="task-header">
        <h3>${task.name}</h3>

        <span class="priority ${task.priority}">
          ${task.priority}
        </span>
      </div>

      <p>${task.description}</p>

      <small>📅 ${task.dueDate || "No Date"}</small>

      <div class="task-buttons">

        <button
          class="complete-btn"
          onclick="toggleComplete(${task.id})"
        >
          ${task.completed ? "Undo" : "Complete"}
        </button>

        <button
          class="edit-btn"
          onclick="editTask(${task.id})"
        >
          Edit
        </button>

        <button
          class="delete-btn"
          onclick="deleteTask(${task.id})"
        >
          Delete
        </button>

      </div>
    `;

    taskList.appendChild(div);
  });

  updateProgress();
}

taskForm.addEventListener("submit", e => {

  e.preventDefault();

  const newTask = {
    id: Date.now(),
    name: document.getElementById("taskName").value,
    description: document.getElementById("taskDesc").value,
    priority: document.getElementById("priority").value,
    dueDate: document.getElementById("dueDate").value,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();

  renderTasks();

  taskForm.reset();
});

function deleteTask(id) {

  tasks = tasks.filter(task => task.id !== id);

  saveTasks();

  renderTasks();
}

function toggleComplete(id) {

  tasks = tasks.map(task => {

    if (task.id === id) {
      task.completed = !task.completed;
    }

    return task;
  });

  saveTasks();

  renderTasks();
}

function editTask(id) {

  const task = tasks.find(t => t.id === id);

  const newName = prompt("Edit task name", task.name);

  if (newName !== null) {
    task.name = newName;
  }

  saveTasks();

  renderTasks();
}

filterInput.addEventListener("keyup", () => {

  const value = filterInput.value.toLowerCase();

  const filtered = tasks.filter(task =>
    task.name.toLowerCase().includes(value)
  );

  renderTasks(filtered);
});

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");
});

renderTasks();

/* WEATHER */

document
  .getElementById("weatherBtn")
  .addEventListener("click", async () => {

    const city =
      document.getElementById("cityInput").value;

    try {

      const response = await fetch(
        `https://wttr.in/${city}?format=j1`
      );

      const data = await response.json();

      const temp =
        data.current_condition[0].temp_C;

      const humidity =
        data.current_condition[0].humidity;

      document.getElementById(
        "weatherResult"
      ).innerHTML = `
        🌍 City: ${city}<br>
        🌡 Temperature: ${temp}°C<br>
        💧 Humidity: ${humidity}%
      `;

    } catch (error) {

      document.getElementById(
        "weatherResult"
      ).innerHTML = "Weather fetch failed";

    }
});