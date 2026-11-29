import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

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
} from "../js/data.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const appJs = fs.readFileSync(path.join(rootDir, "js/app.js"), "utf8");
const dataJs = fs.readFileSync(path.join(rootDir, "js/data.js"), "utf8");

// 1. Verify required DOM IDs exist in index.html
const requiredIds = [
  "theme-toggle",
  "theme-icon",
  "theme-label",
  "menu-toggle",
  "nav-links",
  "hero-summary",
  "hero-cv-btn",
  "metrics-strip",
  "kompetensi",
  "comp-tablist",
  "comp-panel",
  "projects-grid",
  "other-projects",
  "studi-rapps",
  "tab-btn-sort",
  "tab-btn-quiz",
  "lab-view-sort",
  "lab-view-quiz",
  "timeline-list",
  "belajar",
  "learning-board",
  "study-notes",
  "contact-email-link",
  "cv-download-btn",
  "github-link",
  "linkedin-link",
  "contact-form",
  "sender-name",
  "sender-subject",
  "sender-message",
  "form-status",
  "case-modal",
  "modal-code",
  "modal-title",
  "modal-content",
  "modal-close-btn"
];

for (const id of requiredIds) {
  assert.ok(html.includes(`id="${id}"`), `Missing DOM id="${id}" in index.html`);
}

// 2. Verify 4 flagship projects, 3 other projects, counters, nav, and privacy terms
assert.equal(PROJECTS.length, 4, "Should have 4 flagship projects");
assert.deepEqual(
  PROJECTS.map((p) => p.id),
  ["rapps", "apd-rapor", "marimain", "generator-soal"],
  "Projects must follow exact order"
);
for (const p of PROJECTS) {
  assert.equal(p.chips.length, 3, `Project ${p.id} must have 3 tech chips`);
  assert.ok(p.title && p.desc, `Project ${p.id} missing title or desc`);
  assert.ok(p.caseLink || p.caseStudy || p.demoUrl, `Project ${p.id} needs action`);
}
assert.equal(
  PROJECTS.find((p) => p.id === "marimain").demoUrl,
  "https://mari-main.web.app",
  "MariMain demoUrl mismatch"
);
assert.equal(OTHER_PROJECTS.length, 3, "Should have 3 other projects");

assert.equal(COUNTERS.length, 4, "Should have 4 counter configs");
for (const c of COUNTERS) {
  assert.ok(c.value === null || typeof c.value === "number", `Counter ${c.key} must be null or number`);
}

const navMatches = html.match(/<li><a href="#/g) || [];
assert.equal(navMatches.length, 5, "Navigation should have 5 items");
assert.ok(html.includes("Data contoh untuk edukasi; rujuk peraturan resmi ANRI/instansi."));
assert.ok(html.includes("Ryo Praditya Hendrinata, S.Pd."));

const careerGoalRe = /profesi Arsiparis|Persiapan Fungsional Arsiparis|calon arsiparis/i;
assert.ok(!careerGoalRe.test(html), "Career goal phrasing still present in index.html");
assert.ok(!careerGoalRe.test(dataJs), "Career goal phrasing still present in js/data.js");

const forbiddenPublicTerms = [/\butang\b/i, /\bcicilan\b/i, /\bkreditor\b/i, /\b2002\b/];
for (const re of forbiddenPublicTerms) {
  assert.ok(!re.test(html), `Forbidden sensitive term ${re} found in index.html`);
  assert.ok(!re.test(dataJs), `Forbidden sensitive term ${re} found in js/data.js`);
  assert.ok(!re.test(appJs), `Forbidden sensitive term ${re} found in js/app.js`);
}

// 3. Verify Lab Arsip classification integrity
const bucketCodes = new Set(LAB_BUCKETS.map((b) => b.code));
assert.ok(LAB_DOCUMENTS.length >= 6, "Should have at least 6 sample documents");
for (const doc of LAB_DOCUMENTS) {
  assert.ok(bucketCodes.has(doc.correctBucket), `Invalid bucket ${doc.correctBucket} in ${doc.id}`);
  assert.ok(doc.sampleCode && doc.retentionNote, `Missing sampleCode or retentionNote in ${doc.id}`);
}

// 4. Verify Quiz integrity
assert.ok(LAB_QUIZ.length >= 6, "Should have at least 6 quiz questions");
for (const [idx, item] of LAB_QUIZ.entries()) {
  assert.ok(Array.isArray(item.options) && item.options.length === 4, `Quiz #${idx} must have 4 options`);
  assert.ok(item.answer >= 0 && item.answer < item.options.length, `Quiz #${idx} invalid answer index`);
  assert.ok(item.explanation.length > 20, `Quiz #${idx} needs meaningful explanation`);
}

// 5. Verify Competencies, Timeline, Learning Board, Profile
assert.equal(COMPETENCIES.length, 4, "Must map 4 core tasks of JF Arsiparis");
assert.ok(TIMELINE.length >= 4, "Timeline should have at least 4 entries");
assert.ok(LEARNING_BOARD.done.length > 0 && LEARNING_BOARD.inProgress.length > 0 && LEARNING_BOARD.planned.length > 0);
assert.ok(STUDY_NOTES.length >= 3);
assert.ok(PROFILE.name.includes("Ryo Praditya Hendrinata"));

// 6. Verify SEO, meta, OG, CV placeholder, and assets
const requiredHeadTokens = [
  'rel="canonical"',
  'property="og:image"',
  'name="twitter:card"',
  'viewport-fit=cover',
  'assets/favicon.svg',
  'Unduh CV (PDF)',
  'https://github.com/ryopraditya'
];
for (const token of requiredHeadTokens) {
  assert.ok(html.includes(token), `Missing required token "${token}" in index.html`);
}
const themeColorCount = (html.match(/name="theme-color"/g) || []).length;
assert.equal(themeColorCount, 2, "Expected 2 theme-color meta tags (light & dark)");

const requiredFiles = [
  "README.md",
  "robots.txt",
  "sitemap.xml",
  "assets/og-image.png",
  "assets/CV-Ryo-Praditya.pdf",
  "assets/favicon.svg",
  "assets/rapps-1.webp",
  "assets/rapps-2.webp",
  "assets/rapps-3.webp"
];
for (const rel of requiredFiles) {
  assert.ok(fs.existsSync(path.join(rootDir, rel)), `Missing required file ${rel}`);
}
const pdfBuf = fs.readFileSync(path.join(rootDir, "assets/CV-Ryo-Praditya.pdf"));
const pdfLatin = pdfBuf.toString("latin1");
assert.equal(pdfLatin.slice(0, 4), "%PDF", "CV must be a valid PDF file");
assert.ok(pdfBuf.length < 500000, "CV PDF should stay under 500 KB");
for (const bad of ["0821761016301", "Giriwinangun", "HENRINATA", "Excell", "Matemaatika"]) {
  assert.ok(!pdfLatin.includes(bad), `Forbidden sensitive/typo string "${bad}" found in CV PDF`);
}

assert.deepEqual(
  COUNTERS.map((c) => c.value),
  [4, 2, 80, 5],
  "COUNTERS values must match [4, 2, 80, 5]"
);

assert.equal(
  PROFILE.linkedinUrl,
  "https://www.linkedin.com/in/ryo-praditya-hendrinata-5a5a71268",
  "LinkedIn URL mismatch"
);
const imgTags = html.match(/<img\b[^>]*>/g) || [];
assert.equal(imgTags.length, 3, "Expected 3 RAPPS screenshot <img> tags");
for (const tag of imgTags) {
  assert.ok(tag.includes('loading="lazy"'), `Missing loading="lazy" on ${tag}`);
  assert.ok(/alt="[^"]{10,}"/.test(tag), `Missing descriptive alt on ${tag}`);
}

assert.ok(!html.includes('href="#"'), 'Found empty href="#" in index.html');
assert.ok(!html.includes('href="https://www.linkedin.com/"'), "Found placeholder LinkedIn href in index.html");
assert.ok(!html.includes("Portofolio Arsiparis"), 'Found "Portofolio Arsiparis" in index.html');

console.log("OK: All portfolio checks passed.");
