import {
  PROFILE,
  COUNTERS,
  COMPETENCIES,
  PROJECTS,
  OTHER_PROJECTS,
  LAB_BUCKETS,
  LAB_DOCUMENTS,
  LAB_QUIZ,
  TIMELINE,
  LEARNING_BOARD,
  STUDY_NOTES
} from "./data.js";

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* 1. Theme & Mobile Navigation */
function initChrome() {
  const themeBtn = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeLabel = document.getElementById("theme-label");
  const syncThemeLabel = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeIcon.textContent = isDark ? "☀" : "☾";
    themeLabel.textContent = isDark ? "Terang" : "Gelap";
    themeBtn.setAttribute("aria-label", isDark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  };
  syncThemeLabel();

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("rph_theme", next);
    } catch {}
    syncThemeLabel();
  });

  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* 2. Hero Counters & Profile Links */
function renderProfile() {
  const strip = document.getElementById("metrics-strip");
  const items = COUNTERS.filter((c) => typeof c.value === "number");
  strip.hidden = items.length === 0;
  strip.innerHTML = items
    .map(
      (c) => `
      <div class="metric-item">
        <span class="metric-num" aria-hidden="true" data-target="${c.value}" data-suffix="${escapeHtml(c.suffix)}">0${escapeHtml(c.suffix)}</span>
        <span class="sr-only">${c.value}${escapeHtml(c.suffix)}</span>
        <span class="metric-label">${escapeHtml(c.label)}</span>
      </div>`
    )
    .join("");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  strip.querySelectorAll("[data-target]").forEach((el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix;
    if (reduced) {
      el.textContent = target + suffix;
      return;
    }
    const start = performance.now();
    const dur = 1200;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const emailLink = document.getElementById("contact-email-link");
  emailLink.textContent = PROFILE.email;
  emailLink.href = `mailto:${PROFILE.email}`;
  document.getElementById("github-link").href = PROFILE.githubUrl;
  const li = document.getElementById("linkedin-link");
  if (PROFILE.linkedinUrl) {
    li.href = PROFILE.linkedinUrl;
    li.hidden = false;
  } else {
    li.hidden = true;
  }

  const cvBtn = document.getElementById("cv-download-btn");
  if (PROFILE.cvPath && PROFILE.cvPath !== "#kontak") {
    cvBtn.href = PROFILE.cvPath;
    cvBtn.textContent = "Unduh CV (PDF)";
    cvBtn.setAttribute("download", "");
  } else {
    cvBtn.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("form-status").textContent =
        "Catatan: Silakan hubungi melalui surel untuk meminta berkas CV PDF lengkap terbaru.";
      document.getElementById("sender-name").focus();
    });
  }
}

/* 3. Competency Map (4 Tugas Pokok Arsiparis) */
function initCompetencies() {
  const tablist = document.getElementById("comp-tablist");
  const panel = document.getElementById("comp-panel");
  let activeId = COMPETENCIES[0].id;

  function render() {
    tablist.innerHTML = COMPETENCIES.map(
      (c) => `
      <button
        type="button"
        class="comp-tab-btn"
        role="tab"
        aria-selected="${c.id === activeId}"
        data-comp-id="${escapeHtml(c.id)}"
      >
        <span class="comp-tab-code">${escapeHtml(c.code)}</span>
        <span class="comp-tab-title">${escapeHtml(c.title)}</span>
      </button>`
    ).join("");

    const current = COMPETENCIES.find((c) => c.id === activeId) || COMPETENCIES[0];
    panel.innerHTML = `
      <span class="readiness-pill">● Status: ${escapeHtml(current.readiness)}</span>
      <h3>${escapeHtml(current.title)}</h3>
      <p style="color: var(--ink-muted); margin: 0 0 12px;">${escapeHtml(current.summary)}</p>
      <strong style="font-size: 0.9rem;">Bukti Pengalaman &amp; Praktik Terkait:</strong>
      <ul class="evidence-list">
        ${current.evidences.map((ev) => `<li>${escapeHtml(ev)}</li>`).join("")}
      </ul>
      <div class="chip-row">
        ${current.tools.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}
      </div>
    `;

    tablist.querySelectorAll("[data-comp-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeId = btn.getAttribute("data-comp-id");
        render();
      });
    });
  }

  render();
}

/* 4. Projects Folder Grid & Accessible Case Study Modal */
function initProjects() {
  const grid = document.getElementById("projects-grid");
  const modal = document.getElementById("case-modal");
  const modalCode = document.getElementById("modal-code");
  const modalTitle = document.getElementById("modal-title");
  const modalContent = document.getElementById("modal-content");
  const closeBtn = document.getElementById("modal-close-btn");
  let lastTrigger = null;

  grid.innerHTML = PROJECTS.map(
    (p) => `
    <article class="folder-card">
      <div class="folder-tab">${escapeHtml(p.code)} · ${escapeHtml(p.name)}</div>
      <div>
        <div class="folder-top">
          <span class="project-name">${escapeHtml(p.name)}</span>
          <span class="stamp-badge">${escapeHtml(p.stamp)}</span>
        </div>
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="folder-desc">${escapeHtml(p.desc)}</p>
      </div>
      <div class="folder-footer">
        <div class="chip-row" style="margin-top: 0;">
          ${p.chips.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("")}
        </div>
        <div class="card-actions">
          ${
            p.demoUrl
              ? `<a class="btn btn-secondary" href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Buka demo ${escapeHtml(p.name)} di tab baru">Demo</a>`
              : ""
          }
          ${
            p.caseLink
              ? `<a class="btn btn-primary" href="${escapeHtml(p.caseLink)}">Studi Kasus</a>`
              : p.caseStudy
                ? `<button type="button" class="btn btn-primary" data-open-case="${escapeHtml(p.id)}" aria-label="Buka studi kasus ${escapeHtml(p.name)}">Studi Kasus</button>`
                : ""
          }
        </div>
      </div>
    </article>`
  ).join("");

  document.getElementById("other-projects").innerHTML = OTHER_PROJECTS.map(
    (o) => `<li><span class="chip">${escapeHtml(o.code)}</span> <strong>${escapeHtml(o.name)}</strong>: ${escapeHtml(o.desc)}</li>`
  ).join("");

  function openModal(projectId, triggerEl) {
    const proj = PROJECTS.find((item) => item.id === projectId);
    if (!proj || !proj.caseStudy) return;
    lastTrigger = triggerEl;
    modalCode.textContent = `${proj.code} · STUDI KASUS`;
    modalTitle.textContent = proj.name;
    modalContent.innerHTML = `
      <div class="case-block">
        <h3>1. Masalah di Lapangan</h3>
        <p>${escapeHtml(proj.caseStudy.problem)}</p>
      </div>
      <div class="case-block">
        <h3>2. Solusi Sistem yang Dibangun</h3>
        <p>${escapeHtml(proj.caseStudy.solution)}</p>
      </div>
      <div class="case-block">
        <h3>3. Alur Pengelolaan Informasi</h3>
        <ul>
          ${proj.caseStudy.workflow.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ul>
      </div>
      <div class="case-block">
        <h3>4. Dampak &amp; Kepatuhan Privasi</h3>
        <p>${escapeHtml(proj.caseStudy.impact)}</p>
      </div>
    `;
    modal.hidden = false;
    closeBtn.focus();
  }

  function closeModal() {
    modal.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  }

  grid.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.getAttribute("data-open-case"), btn));
  });
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
}

/* 5. Lab Arsip Interactive (Game Tata Arsip UPT Kehutanan + Kuis SRIKANDI/UU 43) */
function initLabArsip() {
  const btnSort = document.getElementById("tab-btn-sort");
  const btnQuiz = document.getElementById("tab-btn-quiz");
  const viewSort = document.getElementById("lab-view-sort");
  const viewQuiz = document.getElementById("lab-view-quiz");

  btnSort.addEventListener("click", () => {
    btnSort.setAttribute("aria-selected", "true");
    btnQuiz.setAttribute("aria-selected", "false");
    viewSort.hidden = false;
    viewQuiz.hidden = true;
  });

  btnQuiz.addEventListener("click", () => {
    btnQuiz.setAttribute("aria-selected", "true");
    btnSort.setAttribute("aria-selected", "false");
    viewQuiz.hidden = false;
    viewSort.hidden = true;
  });

  // --- Simulation 1: Game Klasifikasi "Tata Arsip UPT Kehutanan" ---
  const sortState = {
    index: 0,
    score: 0,
    streak: 0,
    answered: false,
    lastResult: null
  };

  function renderSortGame() {
    if (sortState.index >= LAB_DOCUMENTS.length) {
      viewSort.innerHTML = `
        <div class="doc-card-stage" style="text-align: center;">
          <span class="stamp-badge" style="margin-bottom: 12px;">PEMBERKASAN SELESAI</span>
          <h3>Seluruh ${LAB_DOCUMENTS.length} Berkas Telah Diklasifikasikan!</h3>
          <p style="font-size: 1.05rem; margin-bottom: 18px;">
            Skor Ketepatan Anda: <strong>${sortState.score} / ${LAB_DOCUMENTS.length}</strong> berkas tepat sasaran.
          </p>
          <button type="button" class="btn btn-primary" id="reset-sort-btn">Ulangi Simulasi Pemberkasan</button>
        </div>
        <p class="lab-disclaimer">
          *Catatan: Kode klasifikasi dan angka retensi di atas bersifat simulasi edukatif mengacu pola umum ketatausahaan &amp; fungsi teknis kehutanan. Pelaksanaan kedinasan wajib merujuk Peraturan/Keputusan Klasifikasi Arsip &amp; JRA resmi Kementerian Kehutanan serta ANRI.
        </p>
      `;
      document.getElementById("reset-sort-btn").addEventListener("click", () => {
        sortState.index = 0;
        sortState.score = 0;
        sortState.streak = 0;
        sortState.answered = false;
        sortState.lastResult = null;
        renderSortGame();
      });
      return;
    }

    const doc = LAB_DOCUMENTS[sortState.index];
    viewSort.innerHTML = `
      <div class="lab-hud">
        <strong>Pilih map kode klasifikasi yang paling tepat untuk naskah berikut:</strong>
        <div class="hud-stats">
          <span class="hud-pill">Berkas: ${sortState.index + 1}/${LAB_DOCUMENTS.length}</span>
          <span class="hud-pill">Skor: ${sortState.score}</span>
          <span class="hud-pill">Beruntun: ${sortState.streak}x</span>
        </div>
      </div>

      <div class="doc-card-stage">
        <div class="doc-meta-line">
          <span>ASAL UNIT: ${escapeHtml(doc.origin)}</span>
          <span>•</span>
          <span>AKSES: ${escapeHtml(doc.security)}</span>
        </div>
        <h3 class="doc-title-active">“${escapeHtml(doc.title)}”</h3>
      </div>

      <div class="bucket-grid">
        ${LAB_BUCKETS.map(
          (b) => `
          <button
            type="button"
            class="bucket-btn"
            data-bucket="${escapeHtml(b.code)}"
            ${sortState.answered ? "disabled" : ""}
          >
            <span class="bucket-code">MAP [${escapeHtml(b.code)}]</span>
            <span class="bucket-name">${escapeHtml(b.name)}</span>
            <span style="font-size: 0.8rem; color: var(--ink-muted);">${escapeHtml(b.desc)}</span>
          </button>`
        ).join("")}
      </div>

      ${
        sortState.lastResult
          ? `
        <div class="lab-feedback ${sortState.lastResult.ok ? "correct" : "wrong"}">
          <strong>${
            sortState.lastResult.ok
              ? "✓ Tepat! Berkas masuk ke map yang benar."
              : `✕ Kurang tepat. Berkas ini seharusnya masuk ke Map [${escapeHtml(doc.correctBucket)}].`
          }</strong>
          <p style="margin: 6px 0 12px;">
            Contoh Kode Berkas: <code>${escapeHtml(doc.sampleCode)}</code> — ${escapeHtml(doc.retentionNote)}
          </p>
          <button type="button" class="btn btn-primary" id="next-sort-btn">
            ${sortState.index + 1 < LAB_DOCUMENTS.length ? "Berkas Berikutnya →" : "Lihat Hasil Akhir →"}
          </button>
        </div>`
          : ""
      }

      <p class="lab-disclaimer">
        *Ilustrasi edukatif berbasis pola klasifikasi fungsi umum (KP, KU, PR, HK) &amp; fungsi teknis UPT Kehutanan (DAS/RHL); praktik resmi mengacu regulasi instansi &amp; JRA yang berlaku.
      </p>
    `;

    viewSort.querySelectorAll("[data-bucket]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (sortState.answered) return;
        const chosen = btn.getAttribute("data-bucket");
        const ok = chosen === doc.correctBucket;
        sortState.answered = true;
        if (ok) {
          sortState.score += 1;
          sortState.streak += 1;
        } else {
          sortState.streak = 0;
        }
        sortState.lastResult = { ok, chosen };
        renderSortGame();
      });
    });

    const nextBtn = document.getElementById("next-sort-btn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        sortState.index += 1;
        sortState.answered = false;
        sortState.lastResult = null;
        renderSortGame();
      });
    }
  }

  // --- Simulation 2: Kuis Kearsipan Dasar & SRIKANDI ---
  const quizState = {
    index: 0,
    score: 0,
    picked: null
  };

  function renderQuiz() {
    if (quizState.index >= LAB_QUIZ.length) {
      viewQuiz.innerHTML = `
        <div class="doc-card-stage" style="text-align: center;">
          <span class="stamp-badge orange" style="margin-bottom: 12px;">EVALUASI SELESAI</span>
          <h3>Skor Kuis Kearsipan &amp; SRIKANDI: ${quizState.score} / ${LAB_QUIZ.length}</h3>
          <p style="color: var(--ink-muted); margin-bottom: 18px;">
            Materi mencakup UU No. 43/2009, PP No. 28/2012, instrumen JRA, penyusutan arsip, hingga autentikasi TTE BSrE pada SRIKANDI.
          </p>
          <button type="button" class="btn btn-primary" id="reset-quiz-btn">Kerjakan Ulang Kuis</button>
        </div>
      `;
      document.getElementById("reset-quiz-btn").addEventListener("click", () => {
        quizState.index = 0;
        quizState.score = 0;
        quizState.picked = null;
        renderQuiz();
      });
      return;
    }

    const item = LAB_QUIZ[quizState.index];
    const hasAnswered = quizState.picked !== null;

    viewQuiz.innerHTML = `
      <div class="lab-hud">
        <strong>Uji Pemahaman Regulasi Kearsipan &amp; SRIKANDI</strong>
        <div class="hud-stats">
          <span class="hud-pill">Soal: ${quizState.index + 1}/${LAB_QUIZ.length}</span>
          <span class="hud-pill">Benar: ${quizState.score}</span>
        </div>
      </div>

      <div class="doc-card-stage">
        <h3 class="doc-title-active" style="font-size: 1.14rem;">${escapeHtml(item.q)}</h3>
        <div class="quiz-options">
          ${item.options
            .map((opt, idx) => {
              let cls = "quiz-opt-btn";
              if (hasAnswered) {
                if (idx === item.answer) cls += " is-correct";
                else if (idx === quizState.picked) cls += " is-wrong";
              }
              return `
                <button
                  type="button"
                  class="${cls}"
                  data-quiz-opt="${idx}"
                  ${hasAnswered ? "disabled" : ""}
                >
                  ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
                </button>`;
            })
            .join("")}
        </div>
      </div>

      ${
        hasAnswered
          ? `
        <div class="lab-feedback ${quizState.picked === item.answer ? "correct" : "wrong"}">
          <strong>${
            quizState.picked === item.answer ? "✓ Jawaban Benar!" : "✕ Belum Tepat."
          }</strong>
          <p style="margin: 6px 0 12px;">${escapeHtml(item.explanation)}</p>
          <button type="button" class="btn btn-primary" id="next-quiz-btn">
            ${quizState.index + 1 < LAB_QUIZ.length ? "Soal Berikutnya →" : "Lihat Skor Akhir →"}
          </button>
        </div>`
          : ""
      }
    `;

    viewQuiz.querySelectorAll("[data-quiz-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (quizState.picked !== null) return;
        const idx = Number(btn.getAttribute("data-quiz-opt"));
        quizState.picked = idx;
        if (idx === item.answer) quizState.score += 1;
        renderQuiz();
      });
    });

    const nextQuizBtn = document.getElementById("next-quiz-btn");
    if (nextQuizBtn) {
      nextQuizBtn.addEventListener("click", () => {
        quizState.index += 1;
        quizState.picked = null;
        renderQuiz();
      });
    }
  }

  renderSortGame();
  renderQuiz();
}

/* 6. Timeline & Learning Board */
function renderTimelineAndLearning() {
  const tl = document.getElementById("timeline-list");
  tl.innerHTML = TIMELINE.map(
    (t) => `
    <article class="timeline-item">
      <span class="timeline-period">${escapeHtml(t.period)}</span>
      <h3 style="margin: 4px 0 4px;">${escapeHtml(t.title)}</h3>
      <strong style="display: block; font-size: 0.88rem; color: var(--primary); margin-bottom: 8px;">
        ${escapeHtml(t.org)}
      </strong>
      <p style="margin: 0; color: var(--ink-muted); font-size: 0.94rem;">${escapeHtml(t.detail)}</p>
    </article>`
  ).join("");

  const renderCol = (heading, items) => `
    <div class="board-col">
      <h3>${heading}</h3>
      ${items
        .map(
          (i) => `
        <div class="board-item">
          <strong>${escapeHtml(i.title)}</strong>
          <p>${escapeHtml(i.desc)}</p>
        </div>`
        )
        .join("")}
    </div>`;

  document.getElementById("learning-board").innerHTML =
    renderCol('<span aria-hidden="true">✅</span> Sudah Dipelajari', LEARNING_BOARD.done) +
    renderCol('<span aria-hidden="true">🔄</span> Sedang Didalami', LEARNING_BOARD.inProgress) +
    renderCol('<span aria-hidden="true">📌</span> Target Berikutnya', LEARNING_BOARD.planned);

  document.getElementById("study-notes").innerHTML = STUDY_NOTES.map(
    (n, idx) => `
    <details class="note-details" ${idx === 0 ? "open" : ""}>
      <summary>Catatan Belajar #${idx + 1}: ${escapeHtml(n.q)}</summary>
      <p>${escapeHtml(n.a)}</p>
    </details>`
  ).join("");
}

/* 7. Contact Form (Mailto Composer — Zero External Tracking) */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("sender-name").value.trim();
    const subject = document.getElementById("sender-subject").value.trim();
    const message = document.getElementById("sender-message").value.trim();
    if (!name || !subject || !message) return;

    const body = `Halo Ryo,\n\nSaya ${name}.\n\n${message}\n\nSalam,\n${name}`;
    const mailto = `mailto:${encodeURIComponent(PROFILE.email)}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    status.textContent = "Membuka aplikasi surel Anda dengan draf pesan yang sudah terisi...";
    window.location.href = mailto;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initChrome();
  renderProfile();
  initCompetencies();
  initProjects();
  initLabArsip();
  renderTimelineAndLearning();
  initContactForm();
});
