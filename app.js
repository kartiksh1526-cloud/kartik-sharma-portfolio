/* ==========================================================================
   KARTIK SHARMA — PORTFOLIO INTERACTIONS
   ========================================================================== */

const DEMO_PROJECTS = [
  {
    id: "campuspulse",
    title: "CampusPulse — Student Utility & Fest App",
    category: "app",
    lane: "App Dev · Demo",
    summary:
      "Cross-platform mobile and web companion for GGSIPU attendance tracking, class schedules, and college festival updates.",
    tags: ["React", "Capacitor", "Firebase", "Tailwind CSS"],
    problem:
      "First-year students often track 75% subject-wise attendance and changing event schedules manually across scattered documents.",
    solution:
      "Built a responsive React interface packaged with Capacitor for Android and synced with Firebase for real-time campus announcements and offline-safe attendance calculation."
  },
  {
    id: "visionnote",
    title: "VisionNote — Lecture & Whiteboard OCR Summarizer",
    category: "ai",
    lane: "AI / ML · Demo",
    summary:
      "Python and OpenCV pipeline that sharpens whiteboard photographs and summarizes lecture notes into structured revision bullets.",
    tags: ["Python", "OpenCV", "FastAPI", "LLM APIs"],
    problem:
      "Classroom whiteboard photos and handwritten notes captured on phones are difficult to search and revise before exams.",
    solution:
      "Applied adaptive thresholding in OpenCV to enhance legibility, extracted text blocks via FastAPI, and structured concise study summaries."
  },
  {
    id: "devtrack",
    title: "DevTrack — Daily Coding & Study Dashboard",
    category: "web",
    lane: "Web Dev · Demo",
    summary:
      "Full-stack web dashboard to log daily C and Python practice sessions, track coding streaks, and manage sprint tasks.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs"],
    problem:
      "Maintaining daily consistency across coursework and personal coding practice requires a unified, distraction-free log.",
    solution:
      "Designed a modular web tracker with study timers, progress analytics, and clean RESTful persistence."
  },
  {
    id: "quicksplit",
    title: "QuickSplit — Group Expense Ledger",
    category: "app",
    lane: "App & Web · Demo",
    summary:
      "Lightweight expense splitter for student group outings and shared purchases with instant net settlement summaries.",
    tags: ["React Native", "JavaScript", "Node.js", "SQLite"],
    problem:
      "Splitting shared group expenses across multiple payers often results in confusing manual calculations.",
    solution:
      "Built a mobile-first ledger that computes per-person balances and minimum settlement transfers automatically."
  }
];

function initNavigation() {
  const btn = document.getElementById("mobile-menu-btn");
  const nav = document.getElementById("mobile-nav");

  btn?.addEventListener("click", () => {
    if (!nav) return;
    const isHidden = nav.hasAttribute("hidden");
    if (isHidden) {
      nav.removeAttribute("hidden");
      btn.setAttribute("aria-expanded", "true");
    } else {
      nav.setAttribute("hidden", "");
      btn.setAttribute("aria-expanded", "false");
    }
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.setAttribute("hidden", "");
      btn?.setAttribute("aria-expanded", "false");
    });
  });

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));
}

function renderProjects(filter = "all") {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  const items = filter === "all" ? DEMO_PROJECTS : DEMO_PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="project-card">
        <div class="project-top">
          <span class="pill pill-blue">${p.lane}</span>
          <span class="mono-muted">2026</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tag-list">
          ${p.tags.map((t) => `<span>${t}</span>`).join("")}
        </div>
        <div class="project-foot">
          <button type="button" class="btn-link" data-pid="${p.id}">View Details →</button>
          <span class="mono-muted">GitHub Pending</span>
        </div>
      </article>
    `
    )
    .join("");
}

function initProjects() {
  renderProjects("all");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter || "all");
    });
  });

  const modal = document.getElementById("project-modal");
  const kicker = document.getElementById("pm-kicker");
  const body = document.getElementById("pm-body");
  const closeBtn = document.getElementById("pm-close");

  const closeModal = () => {
    modal?.setAttribute("hidden", "");
    modal?.setAttribute("aria-hidden", "true");
  };

  document.getElementById("projects-grid")?.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-pid]");
    if (!trigger || !modal || !kicker || !body) return;
    const p = DEMO_PROJECTS.find((item) => item.id === trigger.dataset.pid);
    if (!p) return;

    kicker.textContent = p.lane.toUpperCase();
    body.innerHTML = `
      <h3 id="pm-title" style="margin:0 0 0.5rem;font-size:1.3rem;">${p.title}</h3>
      <p style="margin:0 0 1rem;color:var(--ink-secondary);font-size:0.93rem;">${p.summary}</p>
      <div class="tag-list">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="modal-sec">
        <h4>Problem Statement</h4>
        <p>${p.problem}</p>
      </div>
      <div class="modal-sec">
        <h4>Implementation Approach</h4>
        <p>${p.solution}</p>
      </div>
    `;
    modal.removeAttribute("hidden");
    modal.setAttribute("aria-hidden", "false");
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

function initResumeAndContact() {
  const resumeModal = document.getElementById("resume-modal");
  const openBtns = [
    document.getElementById("open-resume-btn"),
    document.getElementById("hero-resume-btn"),
    document.getElementById("contact-resume-btn")
  ];

  const closeResume = () => {
    resumeModal?.setAttribute("hidden", "");
    resumeModal?.setAttribute("aria-hidden", "true");
  };

  openBtns.forEach((btn) =>
    btn?.addEventListener("click", () => {
      resumeModal?.removeAttribute("hidden");
      resumeModal?.setAttribute("aria-hidden", "false");
    })
  );

  document.getElementById("close-resume-btn")?.addEventListener("click", closeResume);
  document.getElementById("print-resume-btn")?.addEventListener("click", () => window.print());
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResume();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    ["project-modal", "resume-modal"].forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.hasAttribute("hidden")) {
        el.setAttribute("hidden", "");
        el.setAttribute("aria-hidden", "true");
      }
    });
  });

  document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
    const email = "kartiksh1526@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied to clipboard");
    } catch {
      showToast(email);
    }
  });

  document.getElementById("copy-phone-btn")?.addEventListener("click", async () => {
    const phone = "8882736325";
    try {
      await navigator.clipboard.writeText(phone);
      showToast("Phone number copied");
    } catch {
      showToast(phone);
    }
  });
}

let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.removeAttribute("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.setAttribute("hidden", ""), 2400);
}

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initProjects();
  initResumeAndContact();
});
