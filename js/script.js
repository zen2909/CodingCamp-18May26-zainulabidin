// ==================== DOM Elements ====================
const body = document.body;
const sections = {
  greeting: document.getElementById("greeting-section"),
  timer: document.getElementById("timer-section"),
  todo: document.getElementById("todo-section"),
  links: document.getElementById("links-section"),
};

// ==================== Navigation ====================
const navItems = document.querySelectorAll(".nav-item");
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const sectionId = item.dataset.section;

    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");

    Object.values(sections).forEach((section) => {
      section.classList.remove("active");
    });

    sections[sectionId].classList.add("active");
  });
});

// ==================== Greeting & Time ====================
function updateGreetingAndTime() {
  const now = new Date();
  const hours = now.getHours();
  let greeting = "Good morning";
  let emoji = "🌅";

  if (hours >= 12 && hours < 18) {
    greeting = "Good afternoon";
    emoji = "☀️";
  } else if (hours >= 18) {
    greeting = "Good evening";
    emoji = "🌙";
  }

  document.getElementById("greetingText").innerHTML = `${greeting},`;
  document.getElementById("greetingEmoji").textContent = emoji;

  const clock = document.getElementById("clock");
  const dateElem = document.getElementById("date");

  clock.textContent = now.toLocaleTimeString("en-US", { hour12: false });
  dateElem.textContent = now.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

setInterval(updateGreetingAndTime, 1000);
updateGreetingAndTime();

// Custom name
let userName = localStorage.getItem("userName") || "";
const userNameInput = document.getElementById("userName");
const saveNameBtn = document.getElementById("saveNameBtn");

userNameInput.value = userName;
saveNameBtn.addEventListener("click", () => {
  localStorage.setItem("userName", userNameInput.value);
  alert("Name saved! ✨");
});

// Daily quotes
const quotes = [
  '"Stay focused, stay productive."',
  '"Small progress is still progress."',
  '"Done is better than perfect."',
  '"Focus on the good."',
  '"You got this! 💪"',
];
document.getElementById("dailyQuote").textContent =
  quotes[Math.floor(Math.random() * quotes.length)];

// ==================== Timer ====================
let timerInterval = null;
let timeLeft = 25 * 60;
let timerRunning = false;

const timerDisplay = document.getElementById("timerDisplay");
const timerRing = document.getElementById("timerRing");
const timerStatus = document.getElementById("timerStatus");
const circumference = 2 * Math.PI * 90;

function updateTimerUI() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  timerDisplay.textContent = `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;

  const progress = (25 * 60 - timeLeft) / (25 * 60);
  const dashOffset = circumference * (1 - progress);
  timerRing.style.strokeDashoffset = dashOffset;
}

function startTimer() {
  if (timerRunning) return;
  timerRunning = true;
  timerStatus.textContent = "Focusing... 🧘";
  timerInterval = setInterval(() => {
    if (timeLeft <= 0) {
      stopTimer();
      timerStatus.textContent = "Time is up! Great job! 🎉";
      alert("⏰ Time's up! Great focus session!");
      resetTimer();
    } else {
      timeLeft--;
      updateTimerUI();
    }
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;
  timerStatus.textContent = "Paused ⏸️";
}

function resetTimer() {
  stopTimer();
  timeLeft = 25 * 60;
  updateTimerUI();
  timerStatus.textContent = "Ready to focus 🍅";
}

document.getElementById("startTimer").addEventListener("click", startTimer);
document.getElementById("stopTimer").addEventListener("click", stopTimer);
document.getElementById("resetTimer").addEventListener("click", resetTimer);

updateTimerUI();

// ==================== To-Do List ====================
let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
  renderTodos();
  updateStats();
}

function updateStats() {
  const total = todos.length;
  const completed = todos.filter((t) => t.done).length;
  document.getElementById("taskCount").textContent =
    `${total} task${total !== 1 ? "s" : ""}`;
  document.getElementById("completedCount").textContent =
    `${completed} completed`;
}

function renderTodos() {
  const todoList = document.getElementById("todoList");
  let filteredTodos = todos;

  if (currentFilter === "active") filteredTodos = todos.filter((t) => !t.done);
  if (currentFilter === "completed")
    filteredTodos = todos.filter((t) => t.done);

  todoList.innerHTML = "";

  filteredTodos.forEach((todo, originalIndex) => {
    const actualIndex = todos.findIndex(
      (t) => t.text === todo.text && t.done === todo.done,
    );
    const li = document.createElement("li");
    li.className = "todo-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => {
      todos[actualIndex].done = checkbox.checked;
      saveTodos();
    });

    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.done) span.classList.add("completed");

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    editBtn.title = "Edit";
    editBtn.addEventListener("click", () => {
      const newText = prompt("Edit task:", todo.text);
      if (newText && newText.trim()) {
        todos[actualIndex].text = newText.trim();
        saveTodos();
      }
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑️";
    deleteBtn.title = "Delete";
    deleteBtn.addEventListener("click", () => {
      todos.splice(actualIndex, 1);
      saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
  const input = document.getElementById("newTask");
  const taskText = input.value.trim();

  if (!taskText) {
    alert("Please enter a task!");
    return;
  }

  const isDuplicate = todos.some(
    (t) => t.text.toLowerCase() === taskText.toLowerCase(),
  );
  if (isDuplicate) {
    alert("⚠️ Task already exists!");
    return;
  }

  todos.push({ text: taskText, done: false });
  input.value = "";
  saveTodos();
});

document.getElementById("newTask").addEventListener("keypress", (e) => {
  if (e.key === "Enter") document.getElementById("addTaskBtn").click();
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTodos();
  });
});

document.getElementById("clearCompletedBtn").addEventListener("click", () => {
  todos = todos.filter((t) => !t.done);
  saveTodos();
});

// ==================== Quick Links ====================
let quickLinks = JSON.parse(localStorage.getItem("quickLinks")) || [];

function saveLinks() {
  localStorage.setItem("quickLinks", JSON.stringify(quickLinks));
  renderLinks();
}

function renderLinks() {
  const container = document.getElementById("linksContainer");
  container.innerHTML = "";

  quickLinks.forEach((link, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "link-card-wrapper";

    const linkElement = document.createElement("a");
    linkElement.href = link.url;
    linkElement.target = "_blank";
    linkElement.className = "link-card";
    linkElement.textContent = link.name;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.className = "delete-link-btn";
    deleteBtn.addEventListener("click", () => {
      quickLinks.splice(index, 1);
      saveLinks();
    });

    wrapper.appendChild(linkElement);
    wrapper.appendChild(deleteBtn);
    container.appendChild(wrapper);
  });
}

document.getElementById("addLinkBtn").addEventListener("click", () => {
  const name = document.getElementById("linkName").value.trim();
  let url = document.getElementById("linkUrl").value.trim();

  if (!name || !url) {
    alert("Please enter both name and URL!");
    return;
  }

  if (!url.startsWith("http://") && !url.startsWith("https://")) {
    url = "https://" + url;
  }

  quickLinks.push({ name, url });
  document.getElementById("linkName").value = "";
  document.getElementById("linkUrl").value = "";
  saveLinks();
});

renderTodos();
renderLinks();

// ==================== Dark Mode ====================
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  body.classList.add("dark");
  themeToggle.querySelector(".theme-text").textContent = "Light Mode";
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  const isDark = body.classList.contains("dark");
  themeToggle.querySelector(".theme-text").textContent = isDark
    ? "Light Mode"
    : "Dark Mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
