// Toggle Dark Mode
document.getElementById("modeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  document.getElementById("modeToggle").innerText =
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
  updateProgress();
});

// Add Task
function addTask() {
  const title = document.getElementById("taskTitle").value;
  const desc = document.getElementById("taskDesc").value;
  const start = document.getElementById("taskStart").value;
  const end = document.getElementById("taskEnd").value;
  const category = document.getElementById("taskCategory").value;
  const fileInput = document.getElementById("taskFile");

  if (!title || !category) return alert("Enter task title & category");

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${title}</h3>
    <small>${desc}</small>
    <small>📅 ${start} → ${end}</small>
    <div class="actions">
      <button onclick="this.parentElement.parentElement.remove(); updateProgress();">🗑</button>
    </div>
  `;

  // Attach files
  Array.from(fileInput.files).forEach(file => {
    const url = URL.createObjectURL(file);
    if (file.type.startsWith("image")) {
      card.innerHTML += `<img src="${url}" alt="Task Image">`;
    } else if (file.type.startsWith("video")) {
      card.innerHTML += `<video controls src="${url}"></video>`;
    } else if (file.type.startsWith("audio")) {
      card.innerHTML += `<audio controls src="${url}"></audio>`;
    }
  });

  document.getElementById(category.toLowerCase() + "Tasks").appendChild(card);

  // Reset form
  document.querySelectorAll(".add-task input, .add-task textarea").forEach(el => el.value = "");
  document.getElementById("taskCategory").value = "Work";
  fileInput.value = "";

  updateProgress();
}

function updateProgress() {
  const total = document.querySelectorAll(".card").length;
  const done = document.querySelectorAll(".card.completed").length;
  const percent = total ? (done / total) * 100 : 0;
  document.getElementById("progressFill").style.width = percent + "%";
}
// User Registration
function register() {
  const name = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const user = document.getElementById("regUser").value;
  const pass = document.getElementById("regPass").value;
  const confirm = document.getElementById("regConfirm").value;

  if (!name || !email || !user || !pass) {
    alert("Please fill all fields");
    return;
  }
  if (pass !== confirm) {
    alert("Passwords do not match");
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  if (users.find(u => u.user === user)) {
    alert("Username already exists!");
    return;
  }

  users.push({ name, email, user, pass });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful! Please login.");
  window.location.href = "login.html";
}

// User Login
function login() {
  const user = document.getElementById("loginUser").value;
  const pass = document.getElementById("loginPass").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  let currentUser = users.find(u => u.user === user && u.pass === pass);

  if (currentUser) {
    localStorage.setItem("loggedInUser", JSON.stringify(currentUser));
    window.location.href = "index.html";
  } else {
    alert("Invalid username or password");
  }
}

// Logout
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// Redirect to login if not logged in (for index7.html)
if (window.location.pathname.includes("index.html")) {
  const loggedInUser = localStorage.getItem("loggedInUser");
  if (!loggedInUser) {
    alert("Please login first!");
    window.location.href = "login.html";
  }
}
