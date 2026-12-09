/* =========================================================
   PORTFOLIO SCRIPT (vanilla JavaScript, no libraries)

   PART 1  - Your data   (edit this part to customise the site)
   PART 2  - Small helper functions
   PART 3  - Building the page from the data & interactive demos
   PART 4  - Interactions, animations, canvas & command palette
   ========================================================= */

document.documentElement.classList.add("js");


/* =========================================================
   PART 1 - YOUR DATA
   Every item below is a SAMPLE placeholder unless marked real.
   Use "#" for a link you do not have yet.
   ========================================================= */

const RESUME_FILE = ""; // example: "resume.pdf"

const TYPING_WORDS = ["Python", "programming", "designing", "game development"];

const STATUS_MESSAGES = [
  "Exploring Python & Game Dev",
  "BCA 1st Year @ Jain University, Kochi",
  "Open to Hackathons & Study Groups",
  "Turning small ideas into working code"
];

const DEFAULT_SKILLS = [
  { group: "Programming", items: [
    { name: "Python", level: 40 }, { name: "Programming", level: 35 } ] },
  { group: "Design", items: [
    { name: "Designing", level: 45 } ] },
  { group: "Games", items: [
    { name: "Gaming", level: 70 }, { name: "Game development (Scratch)", level: 45 } ] }
];

const ACH_CATEGORIES = [
  { id: "Academic",    icon: "🎓" },
  { id: "Programming", icon: "💻" },
  { id: "Project",     icon: "🛠️" },
  { id: "Tech Event",  icon: "🏁" },
  { id: "Learning",    icon: "📚" },
  { id: "Leadership",  icon: "🤝" }
];

const ACHIEVEMENTS = [
  { real: true, category: "Programming", title: "Little KITEs, District A Grade", desc: "Earned an A grade at the district level in Little KITEs for game development using Scratch.", date: "[Add year]", link: "" },
  { category: "Academic", title: "Good semester result", desc: "Replace with your actual result or rank, for example 'Scored X% in Semester 1'.", date: "2026-27", link: "" },
  { category: "Academic", title: "Subject topper or department recognition", desc: "Add this only if it really happened. Delete it otherwise.", date: "2026-27", link: "" },
  { category: "Programming", title: "HackerRank problems solved", desc: "Write how many problems you solved and in which language, with your profile link.", date: "2026-27", link: "https://www.hackerrank.com/" },
  { category: "Programming", title: "Beginner coding challenge completed", desc: "Describe the challenge, what you built and what you learned.", date: "2026-27", link: "" },
  { category: "Project", title: "Personal portfolio website", desc: "This website. Built with HTML, CSS and JavaScript.", date: "2026-27", link: "https://github.com/YOUR-USERNAME/portfolio" },
  { category: "Project", title: "JavaScript calculator", desc: "Describe the features you added, such as keyboard support or a history list.", date: "2026-27", link: "" },
  { category: "Tech Event", title: "Hackathon participation", desc: "Name the event, your team, and what you built in the time you had.", date: "2026-27", link: "" },
  { category: "Tech Event", title: "Technical workshop attended", desc: "Write the topic, the organiser and one thing you learned.", date: "2026-27", link: "" },
  { category: "Learning", title: "Online programming course completed", desc: "For example an NPTEL, Coursera or freeCodeCamp course. Add the certificate link.", date: "2026-27", link: "" },
  { category: "Learning", title: "Learned a new language", desc: "Say which language and show one small program you wrote with it.", date: "2026-27", link: "" },
  { category: "Leadership", title: "Volunteered at a college tech event", desc: "Describe your role, such as registration, logistics or helping participants.", date: "2026-27", link: "" },
  { category: "Leadership", title: "Peer-learning session", desc: "Explain what you taught your classmates and how many attended.", date: "2026-27", link: "" }
];

const PROJECTS = [
  { icon: "🌐", title: "Personal Portfolio Website", tech: ["HTML", "CSS", "JavaScript"],
    desc: "A responsive site that showcases my skills, projects and achievements.",
    learned: "Layouts with CSS grid, dark mode, animations and working with the DOM.", github: "#", demo: "#", demoId: "portfolio" },
  { icon: "🧮", title: "Simple Calculator", tech: ["HTML", "CSS", "JavaScript"],
    desc: "A calculator with basic arithmetic, keyboard support, a clear button and a clean keypad.",
    learned: "Handling button events and avoiding bugs with decimals.", github: "#", demo: "#", demoId: "calculator" },
  { icon: "🗂️", title: "Student Record Management System", tech: ["Python"],
    desc: "A console program to add, search, update and delete student records.",
    learned: "Functions, lists, dictionaries and saving data to a file.", github: "#", demo: "#", demoId: "student-cli" },
  { icon: "✅", title: "To-Do List Application", tech: ["JavaScript", "HTML", "CSS"],
    desc: "Add, complete and delete tasks, with tasks kept after a page refresh.",
    learned: "Arrays, localStorage and updating the page from data.", github: "#", demo: "#", demoId: "todo" },
  { icon: "📖", title: "Library Management System", tech: ["Python", "MySQL"],
    desc: "Tracks books, members and borrowing using a MySQL database.",
    learned: "Designing tables, SQL queries, and connecting Python to a database.", github: "#", demo: "#", demoId: "library-cli" },
  { icon: "🎯", title: "Number Guessing Game", tech: ["Python"],
    desc: "The computer picks a number and gives hints until you guess it.",
    learned: "Loops, conditions and the random module.", github: "#", demo: "#", demoId: "guess" },
  { icon: "⭕", title: "Tic-Tac-Toe Game", tech: ["HTML", "CSS", "JavaScript"],
    desc: "A two-player or vs-bot game that detects wins and draws and lets you restart.",
    learned: "Game logic, checking winning patterns, and keeping state.", github: "#", demo: "#", demoId: "tictactoe" }
];

const CERTIFICATES = [
  { title: "Programming Fundamentals Certificate", org: "[Issuing organisation]", date: "[Month Year]", link: "#" },
  { title: "Python Certification", org: "[Issuing organisation]", date: "[Month Year]", link: "#" },
  { title: "Web Development Certificate", org: "[Issuing organisation]", date: "[Month Year]", link: "#" },
  { title: "Database Certificate", org: "[Issuing organisation]", date: "[Month Year]", link: "#" },
  { title: "Technical Workshop Certificate", org: "[College or organiser]", date: "[Month Year]", link: "#" },
  { title: "Online Course Completion", org: "[NPTEL / Coursera / other]", date: "[Month Year]", link: "#" }
];

const ACTIVITIES = [
  { date: "[Month Year]", type: "Hackathon", title: "[Hackathon name]", desc: "Sample entry. Describe your team and what you built." },
  { date: "[Month Year]", type: "Tech fest", title: "[Tech fest name]", desc: "Sample entry. Write which events you joined." },
  { date: "[Month Year]", type: "Workshop", title: "[Workshop title]", desc: "Sample entry. Write the topic and one thing you learned." },
  { date: "[Month Year]", type: "Seminar", title: "[Technical seminar]", desc: "Sample entry. Add the speaker or the department." },
  { date: "[Month Year]", type: "Volunteering", title: "[Volunteering role]", desc: "Sample entry. Describe how you helped." },
  { date: "[Month Year]", type: "Peer learning", title: "[Study session]", desc: "Sample entry. Say what you taught or learned." }
];


/* =========================================================
   PART 2 - HELPER FUNCTIONS
   ========================================================= */

const $  = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isFinePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
}

function isPlaceholder(link) {
  return !link || link === "#";
}

function levelLabel(level) {
  if (level <= 25) return "Just started";
  if (level <= 55) return "Learning";
  return "Comfortable";
}

function saveData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
function loadData(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch (e) { return null; }
}


/* =========================================================
   PARTICLES, CONFETTI, TRAIL & CLICK SHOCKWAVE ENGINE
   ========================================================= */

const confettiCanvas = $("#confettiCanvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiPieces = [];
let sparkParticles = [];
let clickRipples = [];
let confettiFrame = null;
let cursorTrailEnabled = loadData("portfolio-trail") !== false;

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function ensureFxLoop() {
  if (!confettiFrame) confettiFrame = requestAnimationFrame(animateFx);
}

function launchConfetti(count = 75) {
  if (prefersReducedMotion()) return;
  const colors = ["#9D4EDD", "#F042C8", "#4F6BFF", "#FFA987", "#E11D48", "#FFFFFF"];
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
    const speed = 6 + Math.random() * 9;
    confettiPieces.push({
      x: window.innerWidth * (0.25 + Math.random() * 0.5),
      y: window.innerHeight * 0.65,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2,
      size: 5 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      alpha: 1
    });
  }
  ensureFxLoop();
}

function spawnClickBurst(x, y) {
  if (prefersReducedMotion()) return;
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const palette = isLight
    ? ["#7C3AED", "#3B5BFF", "#DB2777", "#E11D48"]
    : ["#9D4EDD", "#4F6BFF", "#F042C8", "#FFA987", "#E11D48"];

  clickRipples.push({
    x, y, r: 4, maxR: 54, alpha: 0.65,
    color: palette[Math.floor(Math.random() * palette.length)]
  });

  for (let i = 0; i < 12; i++) {
    const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.4;
    const speed = 1.6 + Math.random() * 3.4;
    sparkParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size: 2 + Math.random() * 2.5,
      alpha: 0.95,
      decay: 0.025 + Math.random() * 0.015,
      color: palette[Math.floor(Math.random() * palette.length)],
      glyph: Math.random() < 0.3 ? (Math.random() < 0.5 ? "0" : "1") : null
    });
  }
  ensureFxLoop();
}

function spawnTrailSpark(x, y) {
  if (!cursorTrailEnabled || prefersReducedMotion()) return;
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  const palette = isLight ? ["#7C3AED", "#3B5BFF", "#DB2777"] : ["#9D4EDD", "#4F6BFF", "#F042C8", "#FFA987"];
  sparkParticles.push({
    x: x + (Math.random() - 0.5) * 8,
    y: y + (Math.random() - 0.5) * 8,
    vx: (Math.random() - 0.5) * 0.9,
    vy: -0.5 - Math.random() * 0.9,
    size: 1.8 + Math.random() * 2.2,
    alpha: 0.78,
    decay: 0.024 + Math.random() * 0.014,
    color: palette[Math.floor(Math.random() * palette.length)],
    glyph: Math.random() < 0.25 ? (Math.random() < 0.5 ? "0" : "1") : null
  });
  ensureFxLoop();
}

function animateFx() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  // Expanding click shockwave ripples
  clickRipples.forEach((rp) => {
    rp.r += (rp.maxR - rp.r) * 0.16;
    rp.alpha -= 0.032;
    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(0, rp.alpha);
    confettiCtx.strokeStyle = rp.color;
    confettiCtx.lineWidth = 2;
    confettiCtx.beginPath();
    confettiCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
    confettiCtx.stroke();
    confettiCtx.restore();
  });
  clickRipples = clickRipples.filter((rp) => rp.alpha > 0.02);

  // Cursor & burst micro-particles
  confettiCtx.font = "600 11px 'JetBrains Mono', monospace";
  confettiCtx.textAlign = "center";
  confettiCtx.textBaseline = "middle";
  sparkParticles.forEach((sp) => {
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vx *= 0.97;
    sp.alpha -= sp.decay;
    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(0, sp.alpha);
    confettiCtx.fillStyle = sp.color;
    confettiCtx.shadowColor = sp.color;
    confettiCtx.shadowBlur = 8;
    if (sp.glyph) {
      confettiCtx.fillText(sp.glyph, sp.x, sp.y);
    } else {
      confettiCtx.beginPath();
      confettiCtx.arc(sp.x, sp.y, sp.size * Math.max(0.25, sp.alpha), 0, Math.PI * 2);
      confettiCtx.fill();
    }
    confettiCtx.restore();
  });
  sparkParticles = sparkParticles.filter((sp) => sp.alpha > 0.02);

  // Confetti pieces
  confettiPieces.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.28;
    p.vx *= 0.99;
    p.rot += p.vRot;
    if (p.y > confettiCanvas.height * 0.85) p.alpha -= 0.03;

    confettiCtx.save();
    confettiCtx.globalAlpha = Math.max(0, p.alpha);
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
    confettiCtx.restore();
  });
  confettiPieces = confettiPieces.filter((p) => p.alpha > 0 && p.y < confettiCanvas.height + 30);

  if (confettiPieces.length > 0 || sparkParticles.length > 0 || clickRipples.length > 0) {
    confettiFrame = requestAnimationFrame(animateFx);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    confettiFrame = null;
  }
}


/* =========================================================
   PART 3 - BUILDING THE PAGE FROM THE DATA
   ========================================================= */

/* ---------- Skills ---------- */
let skills = loadData("portfolio-skills") || JSON.parse(JSON.stringify(DEFAULT_SKILLS));
let editingSkills = false;
let skillsAnimated = false;

function renderSkills(animateBars = skillsAnimated) {
  const grid = $("#skillsGrid");
  grid.classList.toggle("editing", editingSkills);

  grid.innerHTML = skills.map((group, g) => {
    const items = group.items.map((skill, i) => `
      <div class="skill">
        <div class="skill-top">
          <span>${esc(skill.name)}</span>
          <span class="skill-level">${skill.level}% · ${levelLabel(skill.level)}</span>
        </div>
        <div class="bar"><div class="bar-fill" data-target="${skill.level}" style="width:${animateBars ? skill.level : 0}%"></div></div>
        <div class="skill-edit">
          <input type="range" min="0" max="100" step="5" value="${skill.level}"
                 data-group="${g}" data-item="${i}" aria-label="Level for ${esc(skill.name)}">
          <button class="remove-skill" type="button" data-group="${g}" data-item="${i}"
                  aria-label="Remove ${esc(skill.name)}">×</button>
        </div>
      </div>`).join("");

    return `<article class="card spotlight skill-group reveal visible"><h3>${esc(group.group)}</h3>${items}</article>`;
  }).join("");

  if (skills.every((group) => group.items.length === 0)) {
    grid.innerHTML = '<p class="empty-note">No skills left. Press "Reset to defaults" or add a skill above.</p>';
  }
}

function animateSkillBars() {
  if (skillsAnimated) return;
  skillsAnimated = true;
  $$("#skillsGrid .bar-fill").forEach((bar, idx) => {
    setTimeout(() => {
      bar.style.width = bar.dataset.target + "%";
    }, idx * 80);
  });
}

$("#skillsGrid").addEventListener("input", (event) => {
  if (event.target.type !== "range") return;
  const { group, item } = event.target.dataset;
  const skill = skills[group].items[item];
  skill.level = Number(event.target.value);
  const box = event.target.closest(".skill");
  box.querySelector(".bar-fill").style.width = skill.level + "%";
  box.querySelector(".skill-level").textContent = `${skill.level}% · ${levelLabel(skill.level)}`;
  saveData("portfolio-skills", skills);
});

$("#skillsGrid").addEventListener("click", (event) => {
  const button = event.target.closest(".remove-skill");
  if (!button) return;
  const { group, item } = button.dataset;
  skills[group].items.splice(item, 1);
  if (skills[group].items.length === 0) skills.splice(group, 1);
  saveData("portfolio-skills", skills);
  renderSkills(true);
});

$("#editSkillsBtn").addEventListener("click", () => {
  editingSkills = !editingSkills;
  $("#editSkillsBtn").textContent = editingSkills ? "Done editing" : "Edit skills";
  $("#editSkillsBtn").setAttribute("aria-pressed", editingSkills);
  $("#resetSkillsBtn").hidden = !editingSkills;
  $("#skillsHint").hidden = !editingSkills;
  $("#addSkillForm").hidden = !editingSkills;
  renderSkills(true);
});

$("#resetSkillsBtn").addEventListener("click", () => {
  skills = JSON.parse(JSON.stringify(DEFAULT_SKILLS));
  saveData("portfolio-skills", skills);
  renderSkills(true);
  showToast("Skills are back to the defaults.");
});

$("#newSkillLevel").addEventListener("input", (e) => {
  $("#newSkillLevelVal").textContent = e.target.value + "%";
});

$("#addSkillForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#newSkillName").value.trim();
  const groupName = $("#newSkillGroup").value.trim() || "Other";
  const level = Number($("#newSkillLevel").value);
  if (!name) return;

  const existing = skills.find((g) => g.group.toLowerCase() === groupName.toLowerCase());
  if (existing) {
    existing.items.push({ name, level });
  } else {
    skills.push({ group: groupName, items: [{ name, level }] });
  }
  saveData("portfolio-skills", skills);
  renderSkills(true);
  $("#newSkillName").value = "";
  showToast(`Added "${name}" to ${groupName}!`);
});


/* ---------- Achievements ---------- */
let activeCategory = "All";

function renderAchievementFilters() {
  const tiles = [{ id: "All", icon: "⭐" }, ...ACH_CATEGORIES].map((cat) => {
    const count = cat.id === "All" ? ACHIEVEMENTS.length : ACHIEVEMENTS.filter((a) => a.category === cat.id).length;
    return `<button class="ach-tile" type="button" data-cat="${esc(cat.id)}" aria-pressed="${cat.id === activeCategory}">
              <strong>${count}</strong><span>${cat.icon} ${esc(cat.id)}</span>
            </button>`;
  }).join("");
  $("#achFilters").innerHTML = tiles;
}

function renderAchievements(animate = false) {
  const list = ACHIEVEMENTS.filter((a) => activeCategory === "All" || a.category === activeCategory);
  const iconOf = (name) => (ACH_CATEGORIES.find((c) => c.id === name) || {}).icon || "🏅";

  $("#achGrid").innerHTML = list.map((a, idx) => `
    <article class="card spotlight ach-card ${a.real ? "ach-real" : ""} ${animate ? "card-enter" : ""}" style="${animate ? `animation-delay:${idx * 55}ms` : ""}">
      <div class="proof" role="img" aria-label="${a.real ? "Verified achievement highlight" : "Certificate or proof image placeholder"}">
        ${a.real ? "🏆 District A-Grade Highlight<br><small>Little KITEs · Scratch Game Dev</small>" : "Proof image placeholder<br>(add your certificate photo)"}
      </div>
      <div class="ach-body">
        <div class="ach-meta">
          <span class="badge">${iconOf(a.category)} ${esc(a.category)}</span>
          ${a.real ? '<span class="badge badge-real">✓ Real</span>' : '<span class="badge badge-sample">Sample</span>'}
          <span>${esc(a.date)}</span>
        </div>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        ${a.real ? '<button class="celebrate-mini" type="button" data-celebrate="1">🎉 Celebrate</button>' : ""}
        ${isPlaceholder(a.link) ? "" : `<a href="${esc(a.link)}" target="_blank" rel="noopener noreferrer">View related link ↗</a>`}
      </div>
    </article>`).join("");

  $("#achEmpty").hidden = list.length > 0;
}

$("#achFilters").addEventListener("click", (event) => {
  const tile = event.target.closest(".ach-tile");
  if (!tile) return;
  activeCategory = tile.dataset.cat;
  renderAchievementFilters();
  renderAchievements(true);
});

$("#achGrid").addEventListener("click", (event) => {
  if (event.target.closest("[data-celebrate]")) {
    launchConfetti(85);
    showToast("🎉 District A Grade in Little KITEs — awesome work!");
  }
});


/* ---------- Projects & Filters ---------- */
let activeTech = "All";

function renderProjectFilters() {
  const allTechs = ["All", ...new Set(PROJECTS.flatMap((p) => p.tech))];
  $("#projectFilters").innerHTML = allTechs.map((tech) => {
    const count = tech === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.tech.includes(tech)).length;
    return `<button class="filter-pill" type="button" data-tech="${esc(tech)}" aria-pressed="${tech === activeTech}">
      ${esc(tech)} (${count})
    </button>`;
  }).join("");
}

function renderProjects(animate = false) {
  const filtered = PROJECTS.filter((p) => activeTech === "All" || p.tech.includes(activeTech));

  $("#projectGrid").innerHTML = filtered.map((p, idx) => {
    const hasInteractiveDemo = Boolean(p.demoId) || !isPlaceholder(p.demo);
    return `
    <article class="card spotlight project-card ${animate ? "card-enter" : "reveal"}" style="${animate ? `animation-delay:${idx * 60}ms` : ""}" data-title="${esc(p.title)}">
      <div class="preview-wrap">
        <div class="preview" role="img" aria-label="${esc(p.title)} preview">
          <span class="project-icon-orb" aria-hidden="true">${p.icon}</span>
        </div>
        ${hasInteractiveDemo ? '<span class="demo-pill">▶ Interactive</span>' : ""}
      </div>
      <div class="project-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="tags">${p.tech.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
        <div class="learned-wrap">
          <div class="learned-inner">
            <p class="learned"><strong>What I am learning:</strong> ${esc(p.learned)}</p>
          </div>
        </div>
        <div class="project-actions">
          <button class="btn btn-outline btn-small" type="button" data-action="github" data-link="${esc(p.github)}">GitHub</button>
          <button class="btn btn-primary btn-small" type="button" data-action="demo" data-link="${esc(p.demo)}" data-demoid="${esc(p.demoId || "")}">Live Demo</button>
          <button class="btn btn-ghost btn-small" type="button" data-action="toggle" aria-expanded="false">Details</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

$("#projectFilters").addEventListener("click", (event) => {
  const pill = event.target.closest(".filter-pill");
  if (!pill) return;
  activeTech = pill.dataset.tech;
  renderProjectFilters();
  renderProjects(true);
});

$("#projectGrid").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const card = button.closest(".project-card");
  const action = button.dataset.action;

  if (action === "toggle") {
    const open = card.classList.toggle("open");
    button.setAttribute("aria-expanded", open);
    button.textContent = open ? "Hide details" : "Details";
    return;
  }

  const link = button.dataset.link;
  const demoId = button.dataset.demoid;

  if (action === "demo" && isPlaceholder(link) && demoId) {
    const proj = PROJECTS.find((p) => p.demoId === demoId);
    openDemoModal(proj);
    return;
  }

  if (isPlaceholder(link)) {
    showToast("No link yet. Add your " + (action === "github" ? "GitHub" : "demo") + " link in script.js.");
  } else {
    window.open(link, "_blank", "noopener");
  }
});


/* ---------- Interactive Project Demo Modal ---------- */
let demoCleanup = null;
let demoLastFocus = null;

function openDemoModal(project) {
  if (!project) return;
  if (demoCleanup) { demoCleanup(); demoCleanup = null; }
  demoLastFocus = document.activeElement;
  $("#demoModalTitle").textContent = `${project.icon} ${project.title}`;
  $("#demoModalSub").textContent = project.desc;
  const stage = $("#demoStage");
  stage.innerHTML = "";

  const builders = {
    calculator: mountCalculatorDemo,
    tictactoe: mountTicTacToeDemo,
    guess: mountGuessDemo,
    todo: mountTodoDemo,
    "student-cli": mountStudentCliDemo,
    "library-cli": mountLibraryCliDemo,
    portfolio: mountPortfolioDemo
  };

  const builder = builders[project.demoId];
  if (builder) demoCleanup = builder(stage) || null;

  $("#demoModal").hidden = false;
  $("#demoModalClose").focus();
}

function closeDemoModal() {
  if (demoCleanup) { demoCleanup(); demoCleanup = null; }
  $("#demoModal").hidden = true;
  if (demoLastFocus) demoLastFocus.focus();
}

$("#demoModalClose").addEventListener("click", closeDemoModal);
$("#demoModal").addEventListener("click", (e) => { if (e.target.id === "demoModal") closeDemoModal(); });

function mountCalculatorDemo(stage) {
  stage.innerHTML = `
    <div class="calc-wrap">
      <div class="calc-display">
        <div class="calc-expr" id="calcExpr"></div>
        <div class="calc-val" id="calcVal">0</div>
      </div>
      <div class="calc-keys">
        <button type="button" data-k="C" class="op">C</button>
        <button type="button" data-k="BS" class="op">⌫</button>
        <button type="button" data-k="%" class="op">%</button>
        <button type="button" data-k="/" class="op">÷</button>
        <button type="button" data-k="7">7</button>
        <button type="button" data-k="8">8</button>
        <button type="button" data-k="9">9</button>
        <button type="button" data-k="*" class="op">×</button>
        <button type="button" data-k="4">4</button>
        <button type="button" data-k="5">5</button>
        <button type="button" data-k="6">6</button>
        <button type="button" data-k="-" class="op">−</button>
        <button type="button" data-k="1">1</button>
        <button type="button" data-k="2">2</button>
        <button type="button" data-k="3">3</button>
        <button type="button" data-k="+" class="op">+</button>
        <button type="button" data-k="0">0</button>
        <button type="button" data-k=".">.</button>
        <button type="button" data-k="=" class="eq">=</button>
      </div>
    </div>`;

  let expr = "";
  const valEl = $("#calcVal");
  const exprEl = $("#calcExpr");

  function compute(str) {
    if (!/^[0-9+\-*/.%()\s]+$/.test(str)) return "Error";
    try {
      const res = Function('"use strict"; return (' + str + ')')();
      if (!Number.isFinite(res)) return "Error";
      return String(Math.round(res * 1e9) / 1e9);
    } catch {
      return "Error";
    }
  }

  function press(key) {
    if (key === "C") {
      expr = "";
      exprEl.textContent = "";
      valEl.textContent = "0";
      return;
    }
    if (key === "BS") {
      expr = expr.slice(0, -1);
      valEl.textContent = expr || "0";
      return;
    }
    if (key === "=") {
      if (!expr) return;
      const res = compute(expr);
      exprEl.textContent = expr + " =";
      valEl.textContent = res;
      expr = res === "Error" ? "" : res;
      return;
    }
    const last = expr.slice(-1);
    if (!expr && "*/%".includes(key)) return;
    if (last && "+-*/%".includes(key) && "+-*/%".includes(last)) {
      expr = expr.slice(0, -1) + key;
    } else {
      expr += key;
    }
    valEl.textContent = expr;
  }

  stage.querySelector(".calc-keys").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-k]");
    if (btn) press(btn.dataset.k);
  });

  function onKey(e) {
    if ($("#demoModal").hidden) return;
    if ("0123456789+-*/.%".includes(e.key)) press(e.key);
    else if (e.key === "Enter") { e.preventDefault(); press("="); }
    else if (e.key === "Backspace") press("BS");
    else if (e.key.toLowerCase() === "c") press("C");
  }
  document.addEventListener("keydown", onKey);
  return () => document.removeEventListener("keydown", onKey);
}

function mountTicTacToeDemo(stage) {
  let board = Array(9).fill("");
  let turn = "X";
  let vsBot = true;
  let over = false;
  let scores = { X: 0, O: 0 };
  const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

  stage.innerHTML = `
    <div class="ttt-top">
      <button type="button" class="btn btn-outline btn-small" id="tttModeBtn">Mode: vs Bot 🤖</button>
      <span class="meta" id="tttScore">X: 0 · O: 0</span>
      <button type="button" class="btn btn-ghost btn-small" id="tttReset">Restart</button>
    </div>
    <div class="ttt-status" id="tttStatus">Your turn (X)</div>
    <div class="ttt-board" id="tttBoard">
      ${board.map((_, i) => `<button type="button" class="ttt-cell" data-i="${i}" aria-label="Cell ${i + 1}"></button>`).join("")}
    </div>`;

  const checkWin = () => {
    for (const line of wins) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) return { winner: board[a], line };
    }
    return board.every(Boolean) ? { winner: "draw", line: [] } : null;
  };

  function syncBoard(winLine = []) {
    $$("#tttBoard .ttt-cell").forEach((cell, i) => {
      cell.textContent = board[i];
      cell.className = "ttt-cell" + (board[i] ? " " + board[i].toLowerCase() : "") + (winLine.includes(i) ? " win" : "");
      cell.disabled = Boolean(board[i]) || over;
    });
    $("#tttScore").textContent = `X: ${scores.X} · O: ${scores.O}`;
  }

  function makeMove(idx) {
    if (board[idx] || over) return;
    board[idx] = turn;
    const res = checkWin();
    if (res) {
      over = true;
      if (res.winner === "draw") {
        $("#tttStatus").textContent = "It's a draw! 🤝";
      } else {
        scores[res.winner]++;
        $("#tttStatus").textContent = `${res.winner} wins! 🎉`;
        launchConfetti(60);
      }
      syncBoard(res.line);
      return;
    }
    turn = turn === "X" ? "O" : "X";
    $("#tttStatus").textContent = vsBot && turn === "O" ? "Bot is thinking..." : `Player ${turn}'s turn`;
    syncBoard();

    if (vsBot && turn === "O" && !over) {
      setTimeout(() => {
        const empty = board.map((v, i) => (v === "" ? i : -1)).filter((i) => i !== -1);
        if (!empty.length || over) return;
        // Smart bot: win if possible, block X, or take center/random
        const findWinning = (sym) => empty.find((i) => {
          board[i] = sym;
          const ok = checkWin()?.winner === sym;
          board[i] = "";
          return ok;
        });
        const pick = findWinning("O") ?? findWinning("X") ?? (board[4] === "" ? 4 : empty[Math.floor(Math.random() * empty.length)]);
        makeMove(pick);
      }, 260);
    }
  }

  function resetGame() {
    board = Array(9).fill("");
    turn = "X";
    over = false;
    $("#tttStatus").textContent = vsBot ? "Your turn (X)" : "Player X's turn";
    syncBoard();
  }

  $("#tttBoard").addEventListener("click", (e) => {
    const cell = e.target.closest(".ttt-cell");
    if (!cell || (vsBot && turn === "O")) return;
    makeMove(Number(cell.dataset.i));
  });
  $("#tttReset").addEventListener("click", resetGame);
  $("#tttModeBtn").addEventListener("click", () => {
    vsBot = !vsBot;
    $("#tttModeBtn").textContent = vsBot ? "Mode: vs Bot 🤖" : "Mode: 2 Players 👥";
    resetGame();
  });
}

function mountGuessDemo(stage) {
  let secret = Math.floor(Math.random() * 100) + 1;
  let attempts = 0;
  let won = false;
  const guesses = [];

  stage.innerHTML = `
    <div class="guess-wrap">
      <p id="guessPrompt">I picked a secret number between <strong>1</strong> and <strong>100</strong>. Can you find it?</p>
      <form class="guess-form" id="guessForm">
        <input type="number" id="guessInput" min="1" max="100" placeholder="1-100" required>
        <button class="btn btn-primary btn-small" type="submit">Guess</button>
        <button class="btn btn-ghost btn-small" type="button" id="guessNewBtn">New Number</button>
      </form>
      <p class="meta" id="guessMeta">Attempts: 0</p>
      <div class="guess-chips" id="guessChips"></div>
    </div>`;

  $("#guessForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (won) return;
    const val = Number($("#guessInput").value);
    if (!val || val < 1 || val > 100) return;
    attempts++;
    guesses.push(val);
    $("#guessInput").value = "";
    $("#guessMeta").textContent = `Attempts: ${attempts}`;
    $("#guessChips").innerHTML = guesses.map((g) => `<span class="guess-chip">${g}</span>`).join("");

    if (val === secret) {
      won = true;
      $("#guessPrompt").innerHTML = `🎯 Spot on! The number was <strong>${secret}</strong> in ${attempts} tries!`;
      launchConfetti(80);
    } else if (Math.abs(val - secret) <= 5) {
      $("#guessPrompt").textContent = val < secret ? "🔥 Very warm! Just a little higher." : "🔥 Very warm! Just a little lower.";
    } else {
      $("#guessPrompt").textContent = val < secret ? "⬆️ Too low! Try higher." : "⬇️ Too high! Try lower.";
    }
  });

  $("#guessNewBtn").addEventListener("click", () => {
    secret = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    won = false;
    guesses.length = 0;
    $("#guessPrompt").innerHTML = "New number picked (<strong>1–100</strong>). Take a guess!";
    $("#guessMeta").textContent = "Attempts: 0";
    $("#guessChips").innerHTML = "";
  });
}

function mountTodoDemo(stage) {
  let todos = loadData("demo-todos") || [
    { text: "Finish Python practice problems", done: true },
    { text: "Build my first hackathon project", done: false },
    { text: "Update my portfolio links", done: false }
  ];

  stage.innerHTML = `
    <form class="todo-form" id="todoForm">
      <input type="text" id="todoInput" placeholder="Add a new task..." maxlength="60" required>
      <button class="btn btn-primary btn-small" type="submit">Add</button>
    </form>
    <div class="todo-list" id="todoList"></div>`;

  function draw() {
    saveData("demo-todos", todos);
    $("#todoList").innerHTML = todos.length
      ? todos.map((t, i) => `
        <div class="todo-item ${t.done ? "done" : ""}">
          <label><input type="checkbox" data-i="${i}" ${t.done ? "checked" : ""}><span>${esc(t.text)}</span></label>
          <button type="button" class="todo-del" data-del="${i}" aria-label="Delete task">✕</button>
        </div>`).join("")
      : '<p class="meta" style="text-align:center;margin:0.5rem 0">No tasks yet — add one above!</p>';
  }
  draw();

  $("#todoForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const txt = $("#todoInput").value.trim();
    if (!txt) return;
    todos.unshift({ text: txt, done: false });
    $("#todoInput").value = "";
    draw();
  });

  $("#todoList").addEventListener("change", (e) => {
    if (e.target.matches("input[type='checkbox']")) {
      todos[Number(e.target.dataset.i)].done = e.target.checked;
      draw();
    }
  });
  $("#todoList").addEventListener("click", (e) => {
    if (e.target.matches("[data-del]")) {
      todos.splice(Number(e.target.dataset.del), 1);
      draw();
    }
  });
}

function mountStudentCliDemo(stage) {
  const records = [
    { roll: "BCA101", name: "Abhay Bibeesh", python: 92 },
    { roll: "BCA102", name: "Ananya Nair", python: 88 },
    { roll: "BCA103", name: "Rohan Menon", python: 84 }
  ];
  stage.innerHTML = `
    <div class="cli-screen" id="cliScreen"></div>
    <div class="cli-actions">
      <button type="button" class="btn btn-outline btn-small" data-cmd="list">list_students()</button>
      <button type="button" class="btn btn-outline btn-small" data-cmd="add">add_sample()</button>
      <button type="button" class="btn btn-outline btn-small" data-cmd="top">top_scorer()</button>
      <button type="button" class="btn btn-ghost btn-small" data-cmd="clear">clear</button>
    </div>`;

  const screen = $("#cliScreen");
  const log = (text, cls = "") => {
    const line = document.createElement("div");
    if (cls) line.className = cls;
    line.textContent = text;
    screen.appendChild(line);
    screen.scrollTop = screen.scrollHeight;
  };
  log("Python 3.12 :: Student Record Management System", "cli-line-ok");
  log("Click any command below to simulate the console program.");

  stage.querySelector(".cli-actions").addEventListener("click", (e) => {
    const cmd = e.target.dataset.cmd;
    if (!cmd) return;
    if (cmd === "clear") { screen.innerHTML = ""; return; }
    log(`>>> ${cmd}`, "cli-line-cmd");
    if (cmd === "list") {
      records.forEach((r) => log(`  ${r.roll} | ${r.name.padEnd(16, " ")} | Score: ${r.python}`));
    } else if (cmd === "add") {
      const next = `BCA10${records.length + 1}`;
      records.push({ roll: next, name: "New Student", python: 78 + Math.floor(Math.random() * 20) });
      log(`✓ Added record ${next}`, "cli-line-ok");
    } else if (cmd === "top") {
      const top = [...records].sort((a, b) => b.python - a.python)[0];
      log(`🏆 Top Scorer: ${top.name} (${top.python}%)`, "cli-line-ok");
    }
  });
}

function mountLibraryCliDemo(stage) {
  const books = [
    { id: 1, title: "Clean Code", available: true },
    { id: 2, title: "Python Crash Course", available: true },
    { id: 3, title: "Learning SQL", available: false }
  ];
  stage.innerHTML = `
    <div class="cli-screen" id="libScreen"></div>
    <div class="cli-actions">
      <button type="button" class="btn btn-outline btn-small" data-cmd="select">SELECT * FROM books;</button>
      <button type="button" class="btn btn-outline btn-small" data-cmd="borrow">Borrow #1</button>
      <button type="button" class="btn btn-outline btn-small" data-cmd="return">Return #3</button>
      <button type="button" class="btn btn-ghost btn-small" data-cmd="clear">Clear</button>
    </div>`;

  const screen = $("#libScreen");
  const log = (text, cls = "") => {
    const line = document.createElement("div");
    if (cls) line.className = cls;
    line.textContent = text;
    screen.appendChild(line);
    screen.scrollTop = screen.scrollHeight;
  };
  log("MySQL + Python Connector :: Library DB Ready", "cli-line-ok");

  stage.querySelector(".cli-actions").addEventListener("click", (e) => {
    const cmd = e.target.dataset.cmd;
    if (!cmd) return;
    if (cmd === "clear") { screen.innerHTML = ""; return; }
    if (cmd === "select") {
      log("mysql> SELECT id, title, status FROM books;", "cli-line-cmd");
      books.forEach((b) => log(`  [${b.id}] ${b.title.padEnd(20, " ")} | ${b.available ? "AVAILABLE" : "BORROWED"}`));
    } else if (cmd === "borrow") {
      books[0].available = false;
      log("mysql> UPDATE books SET available=0 WHERE id=1;", "cli-line-cmd");
      log("✓ Book #1 borrowed successfully.", "cli-line-ok");
    } else if (cmd === "return") {
      books[2].available = true;
      log("mysql> UPDATE books SET available=1 WHERE id=3;", "cli-line-cmd");
      log("✓ Book #3 returned to shelf.", "cli-line-ok");
    }
  });
}

function mountPortfolioDemo(stage) {
  const theme = document.documentElement.getAttribute("data-theme") || "dark";
  const totalSkills = skills.reduce((sum, g) => sum + g.items.length, 0);
  stage.innerHTML = `
    <div style="display:grid;gap:0.85rem;text-align:center;">
      <p style="margin:0">You are currently viewing this project live! ✨</p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.6rem;">
        <span class="badge">Theme: ${theme.toUpperCase()}</span>
        <span class="badge">Skills tracked: ${totalSkills}</span>
        <span class="badge">Projects: ${PROJECTS.length}</span>
        <span class="badge">Achievements: ${ACHIEVEMENTS.length}</span>
      </div>
      <div style="display:flex;justify-content:center;gap:0.6rem;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary btn-small" id="demoToggleTheme">Toggle Dark / Light</button>
        <button type="button" class="btn btn-outline btn-small" id="demoBoom">🎉 Launch Confetti</button>
      </div>
    </div>`;
  $("#demoToggleTheme").addEventListener("click", () => $("#themeToggle").click());
  $("#demoBoom").addEventListener("click", () => launchConfetti(90));
}


/* ---------- Certifications and preview popup ---------- */
function renderCertificates() {
  $("#certGrid").innerHTML = CERTIFICATES.map((c, i) => `
    <article class="card spotlight cert-card reveal">
      <span class="badge badge-sample">Sample</span>
      <h3>${esc(c.title)}</h3>
      <p class="meta">${esc(c.org)}<br>Completed: ${esc(c.date)}</p>
      <button class="btn btn-outline btn-small" type="button" data-cert="${i}">View Certificate</button>
    </article>`).join("");
}

let lastFocused = null;
function openModal(index) {
  const cert = CERTIFICATES[index];
  lastFocused = document.activeElement;
  $("#modalTitle").textContent = cert.title;
  $("#modalMeta").textContent = cert.org + " · " + cert.date;
  $("#certMockTitle").textContent = cert.title;
  $("#certMockOrg").textContent = `${cert.org} · ${cert.date}`;
  const link = $("#modalLink");
  link.hidden = isPlaceholder(cert.link);
  link.href = cert.link;
  $("#certModal").hidden = false;
  $("#modalClose").focus();
}
function closeModal() {
  $("#certModal").hidden = true;
  if (lastFocused) lastFocused.focus();
}

$("#certGrid").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-cert]");
  if (button) openModal(Number(button.dataset.cert));
});
$("#modalClose").addEventListener("click", closeModal);
$("#certModal").addEventListener("click", (event) => { if (event.target.id === "certModal") closeModal(); });


/* ---------- Activities timeline ---------- */
function renderActivities() {
  $("#activityTimeline").innerHTML = ACTIVITIES.map((a) => `
    <li class="timeline-item reveal">
      <span class="timeline-date">${esc(a.date)} · ${esc(a.type)}</span>
      <div class="card spotlight">
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
      </div>
    </li>`).join("");
}

// Build initial sections
renderSkills(false);
renderAchievementFilters();
renderAchievements(false);
renderProjectFilters();
renderProjects(false);
renderCertificates();
renderActivities();


/* =========================================================
   PART 4 - INTERACTIONS, ANIMATIONS & COMMAND PALETTE
   ========================================================= */

/* ---------- Binary Number Matrix Rain Background ---------- */
let matrixEnabled = loadData("portfolio-matrix") !== false;

function initMatrixRain() {
  const canvas = $("#matrixCanvas");
  const toggleBtn = $("#matrixToggle");
  if (!canvas || prefersReducedMotion()) {
    if (toggleBtn) toggleBtn.hidden = true;
    return;
  }

  const ctx = canvas.getContext("2d");
  const fontSize = 16;
  const colWidth = 22;
  let w = 0, h = 0, drops = [], raf = null;
  const pointer = { x: -9999, y: -9999 };

  function buildDrops() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const cols = Math.ceil(w / colWidth);
    drops = Array.from({ length: cols }, (_, i) => ({
      x: i * colWidth + colWidth * 0.5,
      y: Math.random() * -h,
      speed: 1.4 + Math.random() * 2.8,
      len: 10 + Math.floor(Math.random() * 14),
      opacity: 0.28 + Math.random() * 0.55,
      bits: Array.from({ length: 24 }, () => (Math.random() < 0.5 ? "0" : "1")),
      tick: Math.floor(Math.random() * 20)
    }));
  }

  function renderMatrix() {
    if (!matrixEnabled) {
      ctx.clearRect(0, 0, w, h);
      raf = null;
      return;
    }

    ctx.clearRect(0, 0, w, h);
    ctx.font = `600 ${fontSize}px "JetBrains Mono", Consolas, monospace`;
    ctx.textAlign = "center";

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const headBase = isLight ? "59, 91, 255" : "79, 107, 255";
    const nearHead = isLight ? "219, 39, 119" : "255, 169, 135";
    const tailBase = isLight ? "124, 58, 237" : "157, 78, 221";

    for (let i = 0; i < drops.length; i++) {
      const d = drops[i];
      d.y += d.speed;
      d.tick++;

      if (d.tick % 9 === 0) {
        const flipIdx = Math.floor(Math.random() * d.bits.length);
        d.bits[flipIdx] = Math.random() < 0.5 ? "0" : "1";
      }

      const distToMouse = Math.hypot(d.x - pointer.x, d.y - pointer.y);
      const isNear = distToMouse < 130;

      for (let k = 0; k < d.len; k++) {
        const charY = d.y - k * (fontSize + 4);
        if (charY < -fontSize || charY > h + fontSize) continue;

        const progress = 1 - k / d.len;
        const alpha = progress * progress * (isNear ? 0.78 : d.opacity * (isLight ? 0.24 : 0.28));
        const bit = d.bits[(k + Math.floor(d.tick / (isNear ? 3 : 12))) % d.bits.length];

        if (k === 0) {
          ctx.fillStyle = `rgba(${isNear ? nearHead : headBase}, ${Math.min(0.95, alpha * 1.7)})`;
          ctx.shadowColor = isNear ? "rgba(255, 169, 135, 0.7)" : "rgba(79, 107, 255, 0.45)";
          ctx.shadowBlur = isNear ? 12 : 6;
        } else {
          ctx.fillStyle = `rgba(${isNear ? nearHead : tailBase}, ${alpha})`;
          ctx.shadowBlur = 0;
        }
        ctx.fillText(bit, d.x, charY);
      }

      if (d.y - d.len * (fontSize + 4) > h) {
        d.y = -Math.random() * 140;
        d.speed = 1.4 + Math.random() * 2.8;
      }
    }
    ctx.shadowBlur = 0;
    raf = requestAnimationFrame(renderMatrix);
  }

  function syncMatrixState() {
    canvas.classList.toggle("paused", !matrixEnabled);
    if (toggleBtn) {
      toggleBtn.setAttribute("aria-pressed", String(matrixEnabled));
      toggleBtn.title = matrixEnabled ? "Binary Matrix Rain: ON (click to pause)" : "Binary Matrix Rain: OFF (click to enable)";
    }
    saveData("portfolio-matrix", matrixEnabled);
    if (matrixEnabled && !raf) renderMatrix();
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      matrixEnabled = !matrixEnabled;
      syncMatrixState();
      showToast(matrixEnabled ? "01 Binary Matrix Rain enabled!" : "Binary Matrix Rain paused.");
    });
  }

  window.addEventListener("mousemove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }, { passive: true });
  window.addEventListener("resize", buildDrops);

  buildDrops();
  syncMatrixState();
}
initMatrixRain();


/* ---------- Hero Interactive Particle Constellation & Twinkling Bokeh ---------- */
function initHeroCanvas() {
  const canvas = $("#heroCanvas");
  const hero = $("#home");
  if (!canvas || !hero || prefersReducedMotion()) return;

  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, particles = [], bokeh = [], raf = null, active = true;
  const mouse = { x: null, y: null };

  function setup() {
    w = canvas.width = hero.clientWidth;
    h = canvas.height = hero.clientHeight;
    const count = Math.min(64, Math.max(26, Math.floor((w * h) / 20000)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.58,
      vy: (Math.random() - 0.5) * 0.58,
      r: 1.5 + Math.random() * 2.2
    }));
    bokeh = Array.from({ length: 18 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vy: -0.22 - Math.random() * 0.35,
      r: 3 + Math.random() * 6,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function draw() {
    if (!active) { raf = null; return; }
    ctx.clearRect(0, 0, w, h);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    const dotColor = isLight ? "rgba(124, 58, 237, 0.40)" : "rgba(255, 255, 255, 0.48)";
    const lineRgb = isLight ? "124, 58, 237" : "240, 66, 200";
    const bokehRgb = isLight ? "59, 91, 255" : "79, 107, 255";

    // Ambient floating twinkling bokeh orbs
    bokeh.forEach((b) => {
      b.y += b.vy;
      b.phase += 0.03;
      if (b.y < -15) { b.y = h + 15; b.x = Math.random() * w; }
      const alpha = (0.08 + 0.09 * Math.sin(b.phase)) * (isLight ? 0.85 : 1);
      ctx.beginPath();
      ctx.fillStyle = `rgba(${bokehRgb}, ${alpha})`;
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      if (mouse.x !== null) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 150 && dist > 1) {
          p.x -= (dx / dist) * 0.55;
          p.y -= (dy / dist) * 0.55;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - dist / 150) * 0.38})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.fillStyle = dotColor;
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 125) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(${lineRgb}, ${(1 - d / 125) * 0.24})`;
          ctx.lineWidth = 1;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }
    raf = requestAnimationFrame(draw);
  }

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });
  hero.addEventListener("mouseleave", () => { mouse.x = null; mouse.y = null; });
  hero.addEventListener("click", (e) => {
    const rect = hero.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    particles.forEach((p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 160 && dist > 1) {
        p.vx += (dx / dist) * 1.1;
        p.vy += (dy / dist) * 1.1;
      }
    });
  });

  const heroObserver = new IntersectionObserver((entries) => {
    active = entries[0].isIntersecting;
    if (active && !raf) draw();
  }, { threshold: 0.05 });
  heroObserver.observe(hero);

  window.addEventListener("resize", setup);
  setup();
  draw();
}
initHeroCanvas();


/* ---------- Avatar Parallax, 3D Card Tilt, Spotlight & Particle Trail ---------- */
if (!prefersReducedMotion()) {
  document.addEventListener("click", (e) => {
    spawnClickBurst(e.clientX, e.clientY);
  });
}

if (isFinePointer() && !prefersReducedMotion()) {
  const orbit = $("#avatarOrbit");
  const hero = $("#home");
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    orbit.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
  });
  hero.addEventListener("mouseleave", () => { orbit.style.transform = ""; });

  let lastTrailTime = 0;
  let activeTiltCard = null;
  document.addEventListener("mousemove", (e) => {
    const now = performance.now();
    if (now - lastTrailTime > 28) {
      lastTrailTime = now;
      spawnTrailSpark(e.clientX, e.clientY);
    }

    const card = e.target.closest(".spotlight");
    if (activeTiltCard && activeTiltCard !== card) {
      activeTiltCard.style.setProperty("--rx", "0deg");
      activeTiltCard.style.setProperty("--ry", "0deg");
      activeTiltCard = null;
    }
    if (!card) return;
    activeTiltCard = card;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
    card.style.setProperty("--rx", `${((0.5 - py) * 5.5).toFixed(2)}deg`);
    card.style.setProperty("--ry", `${((px - 0.5) * 5.5).toFixed(2)}deg`);
  });

  // Subtle magnetic pull on .magnetic buttons
  $$(".magnetic").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - r.left - r.width / 2) * 0.16;
      const dy = (e.clientY - r.top - r.height / 2) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy - 2}px)`;
    });
    btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
  });
}


/* ---------- Status Pill Cycler & Hero Code Runner ---------- */
let statusIdx = 0;
$("#statusPill").addEventListener("click", () => {
  statusIdx = (statusIdx + 1) % STATUS_MESSAGES.length;
  $("#statusText").textContent = STATUS_MESSAGES[statusIdx];
});

let codeRan = false;
$("#runCodeBtn").addEventListener("click", () => {
  const out = $("#codeOutput");
  codeRan = !codeRan;
  out.hidden = !codeRan;
  $("#runCodeBtn").textContent = codeRan ? "■ Hide" : "▶ Run";
  if (codeRan) {
    out.textContent = `> Output: Abhay Bibeesh | BCA Year 1 @ Jain University | Currently focused on ${$("#typed").textContent || "Python"}!`;
  }
});

$("#playFeaturedBtn").addEventListener("click", () => {
  const ttt = PROJECTS.find((p) => p.demoId === "tictactoe");
  openDemoModal(ttt);
});


/* ---------- Mobile hamburger menu ---------- */
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
$$(".nav-link").forEach((link) => link.addEventListener("click", () => setMenu(false)));


/* ---------- Dark / light theme ---------- */
const themeToggle = $("#themeToggle");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "🌙" : "☀️";
  themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  saveData("portfolio-theme", theme);
}
setTheme(loadData("portfolio-theme") || "dark");
themeToggle.addEventListener("click", () => {
  setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
});


/* ---------- Typing animation (hero) ---------- */
const typedSpan = $("#typed");
let wordIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const word = TYPING_WORDS[wordIndex];
  charIndex += deleting ? -1 : 1;
  typedSpan.textContent = word.slice(0, charIndex);

  let delay = deleting ? 50 : 110;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % TYPING_WORDS.length; delay = 400; }
  setTimeout(typeLoop, delay);
}
if (prefersReducedMotion()) {
  typedSpan.textContent = TYPING_WORDS[0];
} else {
  typeLoop();
}


/* ---------- Resume & Surprise triggers ---------- */
$("#resumeBtn").addEventListener("click", () => {
  if (!RESUME_FILE) {
    showToast("Add your resume file and set RESUME_FILE in script.js.");
    return;
  }
  const a = document.createElement("a");
  a.href = RESUME_FILE;
  a.download = "";
  a.click();
});

$("#logoMark").addEventListener("click", () => {
  launchConfetti(55);
  showToast("🚀 Welcome to Abhay's interactive portfolio!");
});
$("#footerConfettiBtn").addEventListener("click", () => launchConfetti(90));


/* ---------- Scroll reveal & skill bar trigger ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

const skillsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateSkillBars();
    skillsObserver.disconnect();
  }
}, { threshold: 0.18 });
skillsObserver.observe($("#skillsGrid"));


/* ---------- Scroll effects: progress bar, header, active link, timeline ---------- */
const sections = $$("main section[id]");
const navAnchors = $$(".nav-link");
const header = $("#siteHeader");
const toTop = $("#toTop");
const scrollProgress = $("#scrollProgress");
const timelines = $$(".timeline");

function updateTimelines() {
  const triggerY = window.innerHeight * 0.72;
  timelines.forEach((tl) => {
    const rect = tl.getBoundingClientRect();
    const total = rect.height;
    const passed = Math.min(Math.max(triggerY - rect.top, 0), total);
    const pct = total > 0 ? (passed / total) * 100 : 0;
    tl.style.setProperty("--timeline-progress", `${pct.toFixed(1)}%`);
  });

  $$(".timeline-item").forEach((item) => {
    const r = item.getBoundingClientRect();
    item.classList.toggle("in-view", r.top <= triggerY);
  });
}

function onScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
  scrollProgress.style.width = `${pct.toFixed(2)}%`;

  header.classList.toggle("scrolled", window.scrollY > 10);
  toTop.hidden = window.scrollY < 550;

  let current = "home";
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 130) current = section.id;
  });
  if (current === "education") current = "about";

  navAnchors.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + current));
  updateTimelines();
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));


/* ---------- Contact helpers & form validation ---------- */
$("#copyEmailBtn").addEventListener("click", async () => {
  const email = $("#contactEmailLink").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    $("#copyEmailBtn").textContent = "Copied ✓";
    showToast(`Copied ${email} to clipboard!`);
    setTimeout(() => { $("#copyEmailBtn").textContent = "Copy"; }, 2200);
  } catch {
    showToast("Copy failed — click the email link directly.");
  }
});

$("#cMessage").addEventListener("input", (e) => {
  $("#msgCharCount").textContent = `${e.target.value.length} chars`;
});

const form = $("#contactForm");
function setError(fieldId, errorId, message) {
  $("#" + errorId).textContent = message;
  $("#" + fieldId).closest(".field").classList.toggle("invalid", message !== "");
  return message === "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = $("#cName").value.trim();
  const email = $("#cEmail").value.trim();
  const subject = $("#cSubject").value.trim();
  const message = $("#cMessage").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const results = [
    setError("cName", "errName", name.length < 2 ? "Enter your name (at least 2 characters)." : ""),
    setError("cEmail", "errEmail", !emailPattern.test(email) ? "Enter a valid email, like name@example.com." : ""),
    setError("cSubject", "errSubject", subject.length < 3 ? "Enter a subject (at least 3 characters)." : ""),
    setError("cMessage", "errMessage", message.length < 10 ? "Write a message of at least 10 characters." : "")
  ];

  const status = $("#formStatus");
  if (results.includes(false)) {
    status.textContent = "Please fix the highlighted fields.";
    return;
  }

  const to = $(".contact-list a[href^='mailto:']").getAttribute("href");
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = to + "?subject=" + encodeURIComponent(subject) + "&body=" + body;
  status.textContent = "Your email app should open now. Press send there to deliver the message.";
  launchConfetti(60);
  form.reset();
  $("#msgCharCount").textContent = "0 chars";
});


/* ---------- Quick Command Palette (Ctrl+K / Cmd+K) ---------- */
const COMMANDS = [
  { label: "Jump to Home", hint: "Section", run: () => location.hash = "#home" },
  { label: "Jump to About Me", hint: "Section", run: () => location.hash = "#about" },
  { label: "Jump to Technical Skills", hint: "Section", run: () => location.hash = "#skills" },
  { label: "Jump to Achievements", hint: "Section", run: () => location.hash = "#achievements" },
  { label: "Jump to Projects", hint: "Section", run: () => location.hash = "#projects" },
  { label: "Jump to Certifications", hint: "Section", run: () => location.hash = "#certifications" },
  { label: "Jump to Activities", hint: "Section", run: () => location.hash = "#activities" },
  { label: "Jump to Contact", hint: "Section", run: () => location.hash = "#contact" },
  { label: "Play Tic-Tac-Toe Demo", hint: "Interactive", run: () => openDemoModal(PROJECTS.find((p) => p.demoId === "tictactoe")) },
  { label: "Open Simple Calculator Demo", hint: "Interactive", run: () => openDemoModal(PROJECTS.find((p) => p.demoId === "calculator")) },
  { label: "Play Number Guessing Game", hint: "Interactive", run: () => openDemoModal(PROJECTS.find((p) => p.demoId === "guess")) },
  { label: "Open To-Do List Demo", hint: "Interactive", run: () => openDemoModal(PROJECTS.find((p) => p.demoId === "todo")) },
  { label: "Toggle Dark / Light Theme", hint: "Action", run: () => $("#themeToggle").click() },
  { label: "Toggle Binary Matrix Rain", hint: "Effect", run: () => $("#matrixToggle")?.click() },
  { label: "Toggle Cursor Particle Trail", hint: "Effect", run: () => {
    cursorTrailEnabled = !cursorTrailEnabled;
    saveData("portfolio-trail", cursorTrailEnabled);
    showToast(cursorTrailEnabled ? "Cursor particle trail enabled ✨" : "Cursor particle trail paused.");
  }},
  { label: "Toggle Edit Skills Mode", hint: "Action", run: () => { location.hash = "#skills"; $("#editSkillsBtn").click(); } },
  { label: "Launch Confetti Celebration", hint: "Fun", run: () => launchConfetti(100) }
];

let cmdSelected = 0;
let cmdFiltered = COMMANDS;
let cmdLastFocus = null;

function renderCmdList() {
  const list = $("#cmdList");
  if (!cmdFiltered.length) {
    list.innerHTML = '<li class="empty-note" style="padding:1rem">No matching commands.</li>';
    return;
  }
  list.innerHTML = cmdFiltered.map((c, i) => `
    <li>
      <button type="button" class="cmd-item ${i === cmdSelected ? "selected" : ""}" data-idx="${i}" role="option" aria-selected="${i === cmdSelected}">
        <span>${esc(c.label)}</span>
        <small>${esc(c.hint)}</small>
      </button>
    </li>`).join("");
}

function openCmdModal() {
  cmdLastFocus = document.activeElement;
  $("#cmdInput").value = "";
  cmdFiltered = COMMANDS;
  cmdSelected = 0;
  renderCmdList();
  $("#cmdModal").hidden = false;
  $("#cmdInput").focus();
}

function closeCmdModal() {
  $("#cmdModal").hidden = true;
  if (cmdLastFocus) cmdLastFocus.focus();
}

function runCommand(idx) {
  const item = cmdFiltered[idx];
  if (!item) return;
  closeCmdModal();
  item.run();
}

$("#cmdBtn").addEventListener("click", openCmdModal);
$("#cmdClose").addEventListener("click", closeCmdModal);
$("#cmdModal").addEventListener("click", (e) => { if (e.target.id === "cmdModal") closeCmdModal(); });

$("#cmdInput").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  cmdFiltered = COMMANDS.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
  cmdSelected = 0;
  renderCmdList();
});

$("#cmdInput").addEventListener("keydown", (e) => {
  if (!cmdFiltered.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    cmdSelected = (cmdSelected + 1) % cmdFiltered.length;
    renderCmdList();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    cmdSelected = (cmdSelected - 1 + cmdFiltered.length) % cmdFiltered.length;
    renderCmdList();
  } else if (e.key === "Enter") {
    e.preventDefault();
    runCommand(cmdSelected);
  }
});

$("#cmdList").addEventListener("click", (e) => {
  const btn = e.target.closest(".cmd-item");
  if (btn) runCommand(Number(btn.dataset.idx));
});

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if ($("#cmdModal").hidden) openCmdModal(); else closeCmdModal();
    return;
  }
  if (e.key === "Escape") {
    if (!$("#cmdModal").hidden) closeCmdModal();
    else if (!$("#demoModal").hidden) closeDemoModal();
    else if (!$("#certModal").hidden) closeModal();
  }
});


/* ---------- Footer year ---------- */
$("#year").textContent = new Date().getFullYear();
