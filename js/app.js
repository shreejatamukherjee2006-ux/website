/* HabitFlow+ Shared Utilities */

/* API base URL — the one place to change the backend address.
   Running locally (localhost / 127.0.0.1) → your local backend.
   Anywhere else → the deployed backend on Render. */
var API = (location.hostname === "localhost" || location.hostname === "127.0.0.1" || location.protocol === "file:")
  ? "http://localhost:5000/api"
  : "https://habitflow-api-l6bq.onrender.com/api";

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

/* ═══════════════════════════════════════════════════
   HabitFlow+ i18n – Navbar + Page Translation Engine
   Runs on every page after translations.js is loaded
   ═══════════════════════════════════════════════════ */

window.HF_translatePage = function() {
  var code = localStorage.getItem("hf_lang") || "en";
  if (code === "en") return; // English is default, nothing to change
  var langs = window.HF_LANGS;
  if (!langs || !langs[code]) return;
  var t = langs[code];
  var n = t.nav || {};
  var p = t.profile || {};
  var d = t.dashboard || {};
  var c = t.common || {};

  // ── Navbar ───────────────────────────────────────
  // Main links
  var navMap = {
    "dashboard.html":  n.dashboard,
    "analytics.html":  n.analytics,
    "profile.html":    n.profile,
    "calendar.html":   n.calendar,
    "journal.html":    n.journal,
    "photo.html":      n.photo,
    "timer.html":      n.timer,
    "routines.html":   n.routines,
    "challenges.html": n.challenges,
    "boss.html":       n.boss,
    "coach.html":      n.coach,
    "planner.html":    n.planner,
    "suggest.html":    n.suggestions,
    "leaderboard.html":n.leaderboard,
    "report.html":     n.report,
    "roadmap.html":    n.roadmap,
    "partner.html":    n.accountability
  };

  // Translate anchor links in navbar
  document.querySelectorAll(".nav-links a[href]").forEach(function(a) {
    var href = a.getAttribute("href").replace(/.*\//, ""); // basename only
    if (navMap[href]) a.textContent = navMap[href];
  });

  // Features dropdown button label
  document.querySelectorAll(".nav-dropdown-btn").forEach(function(btn) {
    if (n.features) btn.childNodes[0].textContent = n.features + " ";
  });

  // Dropdown section labels
  var sections = document.querySelectorAll(".dropdown-section-label");
  var sectionNames = [n.track, n.productivity, n.aiFeatures, n.insights];
  sections.forEach(function(el, i) { if (sectionNames[i]) el.textContent = sectionNames[i]; });

  // Logout link
  document.querySelectorAll(".nav-links a[onclick*='logout']").forEach(function(a) {
    if (n.logout) a.textContent = n.logout;
  });

  // ── Page-specific translations ───────────────────
  var page = window.location.pathname.split("/").pop() || "dashboard.html";

  // Dashboard
  if (page === "dashboard.html") {
    _setText("pageTitle", d.title);
    _setText("addHabitBtn", d.addHabit);
    _setText("statDoneLabel", d.doneToday);
    _setText("statHabitsLabel", d.totalHabits);
    _setText("statStreakLabel", d.bestStreak);
    _setText("statXPLabel", d.totalXP);
    _setPlaceholder("newHabitName", d.habitName);
    _setText("addHabitSubmit", d.addBtn);
    _setText("cancelHabitBtn", d.cancel);
    _setText("noHabitsMsg", d.noHabits);
    // Category select options label
    var cat = document.getElementById("newHabitCat");
    if (cat) cat.setAttribute("data-i18n-placeholder", d.category);
  }

  // Profile
  if (page === "profile.html") {
    _setText(".page-header h1", p.title, true);
    _setText(".page-header p", p.subtitle, true);
    _setText("#saveBtn", p.saveChanges);
    _setText(".avatar-card .btn-ghost", p.signOut, true);
    _setText(".btn-danger", p.deleteAccount, true);
    _setText(".danger-zone h3", p.dangerZone, true);
    _setText(".danger-zone p:first-of-type", p.dangerDesc, true);
    _setLabel("profileName", p.fullName);
    _setLabel("profileEmail", p.email);
    _setLabel("newPassword", p.newPassword);
  }

  // Analytics
  if (page === "analytics.html") {
    _setText(".page-header h1", t.nav && n.analytics, true);
  }

  // Common page header (fallback) - only on non-profile pages
  if (navMap[page] && page !== "profile.html") {
    var ph = document.querySelector(".page-header h1");
    if (ph && !ph.getAttribute("data-translated")) {
      ph.textContent = navMap[page];
      ph.setAttribute("data-translated","1");
    }
  }

  // ── Common UI words scattered across pages ────────
  // "Today", loading states, etc via data-i18n attrs
  document.querySelectorAll("[data-i18n]").forEach(function(el) {
    var keys = el.getAttribute("data-i18n").split(".");
    var val = t;
    keys.forEach(function(k){ val = val && val[k]; });
    if (val) el.textContent = val;
  });
};

// Helpers
function _setText(idOrSel, text, isSel) {
  if (!text) return;
  var el = isSel ? document.querySelector(idOrSel) : document.getElementById(idOrSel);
  if (el) el.textContent = text;
}
function _setPlaceholder(id, text) {
  if (!text) return;
  var el = document.getElementById(id);
  if (el) el.placeholder = text;
}
function _setLabel(forAttr, text) {
  if (!text) return;
  var el = document.querySelector('label[for="' + forAttr + '"]');
  if (el) el.textContent = text;
}

// Auto-run after DOM is ready
(function() {
  function runTranslate() {
    if (typeof window.HF_LANGS !== "undefined") {
      window.HF_translatePage();
    } else {
      // translations.js not yet parsed — retry once
      setTimeout(window.HF_translatePage, 100);
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runTranslate);
  } else {
    runTranslate();
  }
  // Also re-run when language changes
  window.addEventListener("hf_langchange", function(e) {
    window.HF_translatePage();
  });
})();

/* ── Show profile photo in navbar on all pages ── */
(function() {
  function applyNavPhoto() {
    const photo = localStorage.getItem("profilePhoto");
    const user  = JSON.parse(localStorage.getItem("user") || "{}");
    // Find the Profile nav link and replace with avatar
    document.querySelectorAll('.nav-links a[href="profile.html"]').forEach(function(a) {
      if (a.querySelector(".nav-avatar")) return; // already done
      const wrap = document.createElement("span");
      wrap.style.cssText = "display:inline-flex;align-items:center;gap:7px;";
      const av = document.createElement("span");
      av.className = "nav-avatar";
      av.style.cssText = "width:26px;height:26px;border-radius:50%;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--primary),var(--accent));font-size:.75rem;font-weight:700;color:#fff;flex-shrink:0;border:2px solid rgba(108,99,255,0.4);";
      if (photo) {
        av.innerHTML = '<img src="' + photo + '" style="width:100%;height:100%;object-fit:cover;" />';
      } else {
        av.textContent = (user.name || "P")[0].toUpperCase();
      }
      const txt = document.createElement("span");
      txt.textContent = a.textContent.trim();
      a.textContent = "";
      wrap.appendChild(av);
      wrap.appendChild(txt);
      a.appendChild(wrap);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyNavPhoto);
  } else {
    applyNavPhoto();
  }
  // Re-apply if photo changes in another tab
  window.addEventListener("storage", function(e) {
    if (e.key === "profilePhoto") applyNavPhoto();
  });
})();
