// Editorial Portfolio Logic — Patel Dhvanil (dhvanil.in)

(function () {
  const data = window.RESUME_DATA;
  if (!data) return;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Toast
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  function observeMotionItems() {
    const targets = document.querySelectorAll(
      ".section-head, .project-item, .about-layout > *, .exp-row, .note-row, .stack-row, .repo-row, .contact-info, .contact-form"
    );

    if (!window._motionObserver && "IntersectionObserver" in window) {
      window._motionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              window._motionObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
      );
    }

    targets.forEach((el, idx) => {
      if (el.dataset.motionReady) return;
      el.dataset.motionReady = "1";
      el.classList.add("motion-item");
      const siblingIdx = el.parentElement
        ? Array.from(el.parentElement.children).indexOf(el)
        : idx;
      el.style.setProperty("--delay", `${Math.min(siblingIdx, 5) * 45}ms`);
      if (window._motionObserver) {
        window._motionObserver.observe(el);
      } else {
        el.classList.add("in-view");
      }
    });
  }

  // 1. Selected Work / Projects
  const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
  const projFilters = document.getElementById("project-filters");
  const projGrid = document.getElementById("projects-grid");
  let activeCat = "All";

  function renderProjectTabs() {
    if (!projFilters) return;
    projFilters.innerHTML = categories
      .map(
        (cat) =>
          `<button type="button" class="tab ${cat === activeCat ? "active" : ""}" data-cat="${esc(cat)}">${esc(cat)}</button>`
      )
      .join("");

    projFilters.querySelectorAll(".tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        renderProjectTabs();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    if (!projGrid) return;
    const list =
      activeCat === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeCat);

    projGrid.innerHTML = list
      .map((p, i) => {
        const num = String(i + 1).padStart(2, "0");
        return `
          <button type="button" class="project-item" data-id="${esc(p.id)}">
            <div>
              <div class="project-item-top">
                <span>${num} / ${esc(p.category)}</span>
                <span class="project-arrow" aria-hidden="true">&#8599;</span>
              </div>
              <h3>${esc(p.shortTitle)}</h3>
              <p>${esc(p.overview)}</p>
            </div>
            <div class="project-stack-line">${esc(p.stack.join(" · "))}</div>
          </button>`;
      })
      .join("");

    projGrid.querySelectorAll(".project-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = data.projects.find((item) => item.id === btn.dataset.id);
        if (p) openProjectModal(p);
      });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.setProperty("--px", `${((e.clientX - r.left) / r.width) * 100}%`);
        btn.style.setProperty("--py", `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    });
    observeMotionItems();
  }

  const projectModal = document.getElementById("project-modal");
  const projectModalBody = document.getElementById("project-modal-body");

  const PROJECT_ARCH = {
    "aekads-dooh": {
      nodes: [
        { label: "Admin CMS", sub: "React.js" },
        { label: "API + Sync", sub: "Node · Socket.IO" },
        { label: "Data & Media", sub: "PostgreSQL · Cloudinary" },
        { label: "DOOH Screens", sub: "Live Displays" }
      ],
      repo: "https://github.com/dhvanil1403",
      repoLabel: "github.com/dhvanil1403"
    },
    "taskflow-pro": {
      nodes: [
        { label: "Web Client", sub: "React.js" },
        { label: "REST + Auth", sub: "Express · JWT · RBAC" },
        { label: "Event Bus", sub: "Socket.IO" },
        { label: "Storage", sub: "PostgreSQL" }
      ],
      repo: "https://github.com/dhvanil1403",
      repoLabel: "github.com/dhvanil1403"
    },
    "webrtc-streaming": {
      nodes: [
        { label: "Peer A", sub: "MediaStream" },
        { label: "Signaling", sub: "Node · Socket.IO" },
        { label: "SDP / ICE", sub: "Direct Handshake" },
        { label: "Peer B", sub: "P2P Live View" }
      ],
      repo: "https://github.com/dhvanil1403",
      repoLabel: "github.com/dhvanil1403"
    },
    "realtime-dashboards": {
      nodes: [
        { label: "Devices", sub: "Heartbeats" },
        { label: "WS Pipeline", sub: "Socket.IO" },
        { label: "Aggregator", sub: "Node · PostgreSQL" },
        { label: "Dashboard", sub: "Live Metrics" }
      ],
      repo: "https://github.com/aekads/",
      repoLabel: "github.com/aekads"
    },
    "route-optimization": {
      nodes: [
        { label: "Dispatch UI", sub: "Stops & Orders" },
        { label: "Route Engine", sub: "Node · Express" },
        { label: "Models", sub: "PostgreSQL" },
        { label: "Exports", sub: "PDF / Excel" }
      ],
      repo: null,
      repoLabel: null
    },
    "hrms-attendance": {
      nodes: [
        { label: "HR Portal", sub: "EJS / React" },
        { label: "Auth & RBAC", sub: "JWT · bcrypt" },
        { label: "Attendance API", sub: "Node · Sequelize" },
        { label: "Reports", sub: "PostgreSQL · PDF/XLS" }
      ],
      repo: "https://github.com/dhvanil1403",
      repoLabel: "github.com/dhvanil1403"
    },
    "aookly-social": {
      nodes: [
        { label: "Feed UI", sub: "React.js" },
        { label: "Core API", sub: "Node · Express" },
        { label: "Real-Time", sub: "Socket.IO" },
        { label: "Data & Media", sub: "PostgreSQL · Cloudinary" }
      ],
      repo: "https://github.com/dhvanil1403",
      repoLabel: "github.com/dhvanil1403"
    }
  };

  function renderArchSvg(nodes) {
    const boxW = 112;
    const boxH = 54;
    const gap = 28;
    const startX = 12;
    const y = 18;
    const totalW = startX * 2 + nodes.length * boxW + (nodes.length - 1) * gap;

    const parts = nodes.map((n, i) => {
      const x = startX + i * (boxW + gap);
      const cx = x + boxW / 2;
      const arrow =
        i < nodes.length - 1
          ? `<line x1="${x + boxW + 3}" y1="${y + boxH / 2}" x2="${x + boxW + gap - 6}" y2="${y + boxH / 2}" stroke="#52525b" stroke-width="1.25" />
             <polygon points="${x + boxW + gap - 6},${y + boxH / 2 - 3.5} ${x + boxW + gap - 1},${y + boxH / 2} ${x + boxW + gap - 6},${y + boxH / 2 + 3.5}" fill="#71717a" />`
          : "";
      return `
        <rect x="${x}" y="${y}" width="${boxW}" height="${boxH}" rx="6" fill="#111113" stroke="#3f3f46" stroke-width="1" />
        <text x="${cx}" y="${y + 23}" text-anchor="middle" fill="#fafafa" font-family="Inter, sans-serif" font-size="11" font-weight="600">${esc(n.label)}</text>
        <text x="${cx}" y="${y + 40}" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="8.5">${esc(n.sub)}</text>
        ${arrow}
      `;
    });

    return `<svg viewBox="0 0 ${totalW} ${boxH + 36}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="System architecture diagram">${parts.join("")}</svg>`;
  }

  function openProjectModal(p) {
    if (!projectModal || !projectModalBody) return;
    const arch = PROJECT_ARCH[p.id];
    const diagramBlock = arch
      ? `
      <div class="case-block">
        <h4>System Architecture</h4>
        <div class="arch-diagram">${renderArchSvg(arch.nodes)}</div>
        <p class="case-private-note">Production UI is private/internal &mdash; shown as a high-level system diagram.</p>
        ${
          arch.repo
            ? `<a class="case-repo-link" href="${esc(arch.repo)}" target="_blank" rel="noopener noreferrer">Related GitHub: ${esc(arch.repoLabel)} &#8599;</a>`
            : ""
        }
      </div>`
      : "";

    projectModalBody.innerHTML = `
      <h3 class="case-title">${esc(p.title)}</h3>
      <p class="case-meta">${esc(p.category)} &middot; ${esc(p.badge)}</p>
      ${diagramBlock}
      <div class="case-block">
        <h4>Overview</h4>
        <p>${esc(p.overview)}</p>
      </div>
      <div class="case-block">
        <h4>Contribution</h4>
        <p>${esc(p.contribution)}</p>
      </div>
      <div class="case-block">
        <h4>Impact</h4>
        <p>${esc(p.impact)}</p>
      </div>
      <div class="case-block">
        <h4>Stack</h4>
        <div class="stack-items" style="margin-top:0.35rem;">
          ${p.stack.map((t) => `<span class="stack-item">${esc(t)}</span>`).join("")}
        </div>
      </div>
    `;
    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    if (!el) return;
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("project-modal-close")?.addEventListener("click", () => closeModal(projectModal));
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) closeModal(projectModal);
  });

  renderProjectTabs();
  renderProjects();

  // 2. Experience
  const expWrap = document.getElementById("experience-timeline");
  if (expWrap) {
    expWrap.innerHTML = data.experience
      .map(
        (job) => `
        <article class="exp-row">
          <div>
            <div class="exp-when">${esc(job.period)}</div>
            <div class="exp-where">${esc(job.location)}</div>
          </div>
          <div>
            <h3 class="exp-role-title">${esc(job.role)}</h3>
            <div class="exp-org">${esc(job.company)}</div>
            <ul class="exp-bullets">
              ${job.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}
            </ul>
          </div>
        </article>`
      )
      .join("");
  }

  // 3. Technical Stack Matrix
  const stackEl = document.getElementById("skills-grid");
  if (stackEl) {
    stackEl.innerHTML = data.skills
      .map(
        (cat) => `
        <div class="stack-row">
          <div class="stack-cat">${esc(cat.category)}</div>
          <div class="stack-items">
            ${cat.items.map((item) => `<span class="stack-item">${esc(item)}</span>`).join("")}
          </div>
        </div>`
      )
      .join("");
  }

  const addExp = document.getElementById("additional-expertise");
  if (addExp) {
    addExp.textContent = data.additionalExpertise.join(" · ");
  }

  // 3b. Engineering Notes
  const notesEl = document.getElementById("notes-list");
  if (notesEl && Array.isArray(data.notes)) {
    notesEl.innerHTML = data.notes
      .map(
        (n) => `
        <button type="button" class="note-row" data-note-id="${esc(n.id)}">
          <span class="note-meta">${esc(n.readTime)}</span>
          <div>
            <div class="note-title">${esc(n.title)}</div>
            <div class="note-summary">${esc(n.summary)}</div>
          </div>
          <span class="note-read">Read &#8599;</span>
        </button>`
      )
      .join("");

    notesEl.querySelectorAll(".note-row").forEach((btn) => {
      btn.addEventListener("click", () => {
        const note = data.notes.find((x) => x.id === btn.dataset.noteId);
        if (!note || !projectModal || !projectModalBody) return;
        projectModalBody.innerHTML = `
          <h3 class="case-title">${esc(note.title)}</h3>
          <p class="case-meta">${esc(note.date)} &middot; ${esc(note.readTime)}</p>
          ${note.body.map((para) => `<div class="case-block"><p>${esc(para)}</p></div>`).join("")}
          <div class="case-block">
            <h4>Topics</h4>
            <div class="stack-items" style="margin-top:0.35rem;">
              ${note.tags.map((t) => `<span class="stack-item">${esc(t)}</span>`).join("")}
            </div>
          </div>
        `;
        projectModal.classList.add("open");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      });
    });
  }

  // 3c. Certifications (only displays real entries added to data.js)
  const certsWrap = document.getElementById("certifications-wrap");
  if (certsWrap) {
    const certs = Array.isArray(data.certifications) ? data.certifications : [];
    if (certs.length === 0) {
      certsWrap.style.display = "none";
    } else {
      certsWrap.innerHTML = `
        <span class="expertise-title">Certifications</span>
        <div class="cert-list">
          ${certs
            .map(
              (c) => `
              <a class="cert-item" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">
                <span class="cert-title">${esc(c.title)}</span>
                <span class="cert-meta">${esc(c.issuer)} &middot; ${esc(c.date)} &#8599;</span>
              </a>`
            )
            .join("")}
        </div>
      `;
    }
  }

  // 4. GitHub Repositories Directory Table
  const repoEl = document.getElementById("repos-grid");
  let activeRepoFilter = "All";

  function renderRepos() {
    if (!repoEl) return;
    const list =
      activeRepoFilter === "All"
        ? data.repositories
        : data.repositories.filter((r) => r.owner === activeRepoFilter);

    repoEl.innerHTML = list
      .map(
        (r) => `
        <a class="repo-row" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">
          <span class="repo-name">${esc(r.name)}</span>
          <span class="repo-desc">${esc(r.description)}</span>
          <span class="repo-tech">${esc(r.tech.join(", "))}</span>
          <span class="repo-owner">${esc(r.owner === "Personal" ? "personal" : "aekads")} &#8599;</span>
        </a>`
      )
      .join("");
    if (typeof observeMotionItems === "function") observeMotionItems();
  }

  document.querySelectorAll("#repo-filters .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#repo-filters .tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeRepoFilter = btn.dataset.repoFilter;
      renderRepos();
    });
  });

  renderRepos();

  // 5. Contact Rows
  const contactEl = document.getElementById("contact-cards");
  if (contactEl) {
    const rows = [
      { label: "Email", value: data.profile.email, href: data.profile.emailHref, copy: data.profile.email },
      { label: "Phone", value: data.profile.phone, href: data.profile.phoneHref, copy: data.profile.phone },
      { label: "Location", value: data.profile.location },
      { label: "LinkedIn", value: "in/patel-dhvanil-1427b6307", href: data.profile.linkedin, ext: true },
      { label: "GitHub", value: "github.com/dhvanil1403", href: data.profile.githubPersonal, ext: true },
      { label: "Organization", value: "github.com/aekads", href: data.profile.githubOrg, ext: true }
    ];

    contactEl.innerHTML = rows
      .map(
        (r) => `
        <div class="contact-row">
          <span class="contact-label">${esc(r.label)}</span>
          ${
            r.href
              ? `<a class="contact-value" href="${esc(r.href)}" ${
                  r.ext ? 'target="_blank" rel="noopener noreferrer"' : ""
                }>${esc(r.value)}</a>`
              : `<span class="contact-value">${esc(r.value)}</span>`
          }
          ${r.copy ? `<button type="button" class="copy-link" data-copy="${esc(r.copy)}">Copy</button>` : ""}
        </div>`
      )
      .join("");

    contactEl.querySelectorAll(".copy-link").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const text = btn.dataset.copy;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied ${text}`);
        } catch {
          showToast(text);
        }
      });
    });
  }

  // Contact form mailto
  document.getElementById("contact-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const body = `Hi Dhvanil,\n\n${f.message.value.trim()}\n\n— ${f.name.value.trim()} (${f.email.value.trim()})`;
    const mailto = `mailto:${data.profile.email}?subject=${encodeURIComponent(
      f.subject.value.trim()
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    showToast("Opening email client…");
  });

  // 6. Printable Resume Modal
  const resumeModal = document.getElementById("resume-modal");
  const resumeBody = document.getElementById("resume-modal-body");

  function buildResume() {
    return `
      <h2>${esc(data.profile.name)}</h2>
      <div class="r-role">${esc(data.profile.role)} &mdash; ${esc(data.profile.tagline)}</div>
      <div class="r-contact">
        ${esc(data.profile.location)} &middot; ${esc(data.profile.phone)} &middot; ${esc(data.profile.email)} &middot;
        ${esc(data.profile.githubPersonalLabel)}
      </div>

      <h3>Summary</h3>
      <p>${esc(data.profile.summary)}</p>

      <h3>Experience</h3>
      ${data.experience
        .map(
          (j) => `
          <div class="r-job">
            <div class="r-job-head">
              <span>${esc(j.role)} — ${esc(j.company)}</span>
              <span>${esc(j.period)}</span>
            </div>
            <ul>${j.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
          </div>`
        )
        .join("")}

      <h3>Technical Skills</h3>
      <ul>
        ${data.skills.map((s) => `<li><strong>${esc(s.category)}:</strong> ${esc(s.items.join(", "))}</li>`).join("")}
      </ul>

      <h3>Selected Projects</h3>
      <ul>
        ${data.projects
          .map((p) => `<li><strong>${esc(p.title)}:</strong> ${esc(p.overview)}</li>`)
          .join("")}
      </ul>
    `;
  }

  document.getElementById("open-resume-btn")?.addEventListener("click", () => {
    if (!resumeModal || !resumeBody) return;
    resumeBody.innerHTML = buildResume();
    resumeModal.classList.add("open");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });

  document.getElementById("dock-resume-btn")?.addEventListener("click", () => {
    if (!resumeModal || !resumeBody) return;
    resumeBody.innerHTML = buildResume();
    resumeModal.classList.add("open");
    resumeModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });

  document.getElementById("resume-modal-close")?.addEventListener("click", () => closeModal(resumeModal));
  document.getElementById("print-resume-btn")?.addEventListener("click", () => window.print());
  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeModal(resumeModal);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(projectModal);
      closeModal(resumeModal);
    }
  });

  // 7. Sticky header + hairline progress bar + active nav link
  const header = document.getElementById("site-header");
  const progressLine = document.getElementById("scroll-line-bar");
  const navLinks = Array.from(document.querySelectorAll(".nav a"));
  const dockLinks = Array.from(document.querySelectorAll(".mobile-dock a"));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle("scrolled", y > 24);

    if (progressLine) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressLine.style.width = `${Math.min(100, (y / max) * 100)}%`;
    }

    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop - 140 <= y) activeId = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
    dockLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  observeMotionItems();

  // Mobile nav
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("nav");
  menuBtn?.addEventListener("click", () => {
    const open = nav?.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });
  nav?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      menuBtn?.setAttribute("aria-expanded", "false");
    });
  });

  // Year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
