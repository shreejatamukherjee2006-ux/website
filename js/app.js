/* HabitFlow+ Shared Utilities */

(function () {
  var saved = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);
})();

function toggleDarkMode() {
  var current = document.documentElement.getAttribute("data-theme");
  var next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  var btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = next === "dark" ? "☀️ Light" : "🌙 Dark";
}

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

function toggleDropdown(id) {
  var menu = document.getElementById(id);
  var isOpen = menu && menu.classList.contains("show");
  document.querySelectorAll(".dropdown-menu").forEach(function(m) { m.classList.remove("show"); });
  document.querySelectorAll(".nav-dropdown-btn").forEach(function(b) { b.classList.remove("open"); });
  if (!isOpen && menu) {
    menu.classList.add("show");
    if (menu.previousElementSibling) menu.previousElementSibling.classList.add("open");
  }
}

document.addEventListener("click", function(e) {
  if (!e.target.closest(".nav-dropdown")) {
    document.querySelectorAll(".dropdown-menu").forEach(function(m) { m.classList.remove("show"); });
    document.querySelectorAll(".nav-dropdown-btn").forEach(function(b) { b.classList.remove("open"); });
  }
});

(function () {
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a, .dropdown-menu a").forEach(function(a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });
  var theme = localStorage.getItem("theme") || "dark";
  var btn = document.getElementById("themeToggleBtn");
  if (btn) btn.textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
})();

function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "login.html";
}

function showToast(message, type, duration) {
  type = type || "success";
  duration = duration || 3000;
  var existing = document.querySelector(".toast");
  if (existing) existing.remove();
  var toast = document.createElement("div");
  toast.className = "toast " + type;
  toast.innerHTML = "<span>" + (type === "success" ? "✓" : "x") + "</span><span>" + message + "</span>";
  document.body.appendChild(toast);
  setTimeout(function () {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.3s";
    setTimeout(function () { toast.remove(); }, 300);
  }, duration);
}

function requireAuth() {
  var token = localStorage.getItem("token");
  if (!token) window.location.href = "login.html";
  return token;
}

var CATEGORY_STYLES = {
  Health:       { bg: "rgba(0,229,160,0.12)",   color: "#00e5a0" },
  Study:        { bg: "rgba(108,99,255,0.15)",  color: "#9b93ff" },
  Fitness:      { bg: "rgba(255,107,107,0.12)", color: "#ff7b7b" },
  Productivity: { bg: "rgba(255,186,38,0.12)",  color: "#ffba26" },
  General:      { bg: "rgba(138,158,200,0.12)", color: "#8a9ec8" }
};

var CATEGORY_ICONS = {
  Health: "🍎", Study: "📚", Fitness: "💪", Productivity: "⚡", General: "✨"
};

function getCategoryStyle(cat) {
  return CATEGORY_STYLES[cat] || CATEGORY_STYLES.General;
}