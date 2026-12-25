/* ==========================================================================
   KARTIK SHARMA — FUNKY SYNTH-POP INTERACTIONS
   ========================================================================== */

const DEMO_PROJECTS = [
  {
    id: "campuspulse",
    title: "CampusPulse",
    lane: "App Dev · Demo",
    artClass: "art-app",
    summary:
      "Cross-platform mobile & web companion for GGSIPU attendance tracking, class schedules, and college festival updates.",
    tags: ["React", "Capacitor", "Firebase", "Tailwind"],
    bars: [58, 86, 44, 94, 72],
    problem:
      "First-year students often track 75% subject-wise attendance and fest schedules manually across scattered documents.",
    solution:
      "Built a responsive React interface packaged with Capacitor for Android and synced with Firebase for real-time campus announcements."
  },
  {
    id: "visionnote",
    title: "VisionNote",
    lane: "AI / ML · Demo",
    artClass: "art-ai",
    summary:
      "Python & OpenCV pipeline that sharpens classroom whiteboard photos and summarizes lecture notes into clean study bullets.",
    tags: ["Python", "OpenCV", "FastAPI", "LLM APIs"],
    bars: [48, 92, 76, 84, 62],
    problem:
      "Classroom whiteboard photos and handwritten notes captured on phones are hard to search and revise before exams.",
    solution:
      "Applied adaptive thresholding in OpenCV to sharpen text legibility, extracted blocks via FastAPI, and structured concise revision bullets."
  },
  {
    id: "devtrack",
    title: "DevTrack",
    lane: "Web Dev · Demo",
    artClass: "art-web",
    summary:
      "Full-stack web dashboard to log daily C and Python practice sessions, track coding streaks, and manage sprint tasks.",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "REST APIs"],
    bars: [74, 60, 90, 68, 96],
    problem:
      "Maintaining daily consistency across BCA coursework and personal coding practice needs one distraction-free log.",
    solution:
      "Designed a modular web tracker with study timers, progress analytics, and clean RESTful persistence."
  },
  {
    id: "quicksplit",
    title: "QuickSplit",
    lane: "App & Web · Demo",
    artClass: "art-app",
    summary:
      "Lightweight group expense splitter for student outings and shared purchases with instant net settlement summaries.",
    tags: ["React Native", "JavaScript", "Node.js", "SQLite"],
    bars: [82, 46, 74, 88, 64],
    problem:
      "Splitting shared group expenses across multiple payers often results in confusing manual calculations.",
    solution:
      "Built a mobile-first ledger that computes per-person balances and minimum settlement transfers automatically."
  }
];

function initNav() {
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

  const list = filter === "all" ? DEMO_PROJECTS : DEMO_PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = list
    .map(
      (p) => `
      <article class="arcade-card">
        <div class="arcade-art ${p.artClass}">
          <div class="arcade-art-top">
            <span class="arcade-lane">${p.lane}</span>
            <button type="button" class="arcade-expand" data-pid="${p.id}">Inspect ⤢</button>
          </div>
          <div class="arcade-wave" aria-hidden="true">
            ${p.bars.map((h) => `<span style="height:${h}%"></span>`).join("")}
          </div>
        </div>
        <div class="arcade-body">
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
          <div class="arcade-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <div class="arcade-foot">
            <button type="button" class="arcade-btn" data-pid="${p.id}">Open Preview →</button>
            <span class="nc-year">Demo · 2026</span>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function initProjects() {
  renderProjects("all");

  document.querySelectorAll(".fbtn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fbtn").forEach((b) => b.classList.remove("active"));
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
      <h3 id="pm-title" style="margin:0 0 0.5rem;font-family:var(--font-display);font-size:1.45rem;">${p.title}</h3>
      <p style="margin:0 0 1rem;color:var(--ink-muted);font-size:0.93rem;">${p.summary}</p>
      <div class="arcade-tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <div class="modal-sec">
        <h4>Problem &amp; Scope</h4>
        <p>${p.problem}</p>
      </div>
      <div class="modal-sec">
        <h4>System Architecture</h4>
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

  const emailLink = document.getElementById("email-compose-link");
  if (emailLink && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
    emailLink.href =
      "mailto:kartiksh1526@gmail.com?subject=Let%27s%20Connect%20%E2%80%94%20Kartik%20Sharma&body=Hi%20Kartik%2C%0A%0A";
    emailLink.removeAttribute("target");
    emailLink.removeAttribute("rel");
  }

  document.getElementById("copy-email-btn")?.addEventListener("click", async () => {
    const email = "kartiksh1526@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email copied: kartiksh1526@gmail.com");
    } catch {
      showToast(email);
    }
  });

  document.getElementById("copy-phone-btn")?.addEventListener("click", async () => {
    const phone = "8882736325";
    try {
      await navigator.clipboard.writeText(phone);
      showToast("Phone copied: +91 88827 36325");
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
  initNav();
  initProjects();
  initResumeAndContact();
});
