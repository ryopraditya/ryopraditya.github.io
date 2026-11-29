import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  PROFILE,
  COMPETENCIES,
  PROJECTS,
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
  "rotating-role",
  "hero-summary",
  "metrics-strip",
  "comp-tablist",
  "comp-panel",
  "projects-grid",
  "tab-btn-sort",
  "tab-btn-quiz",
  "lab-view-sort",
  "lab-view-quiz",
  "timeline-list",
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

// 2. Verify APD Rapor is the sole featured flagship & RAPPS has safe framing
const featured = PROJECTS.filter((p) => p.featured);
assert.equal(featured.length, 1, "Exactly one project should be featured");
assert.equal(featured[0].id, "apd-rapor", "APD Rapor must be the flagship featured project");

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
  "robots.txt",
  "sitemap.xml",
  "assets/og-image.png",
  "assets/CV-Ryo-Praditya.pdf",
  "assets/favicon.svg"
];
for (const rel of requiredFiles) {
  assert.ok(fs.existsSync(path.join(rootDir, rel)), `Missing required file ${rel}`);
}
const pdfHeader = fs.readFileSync(path.join(rootDir, "assets/CV-Ryo-Praditya.pdf"), "latin1").slice(0, 4);
assert.equal(pdfHeader, "%PDF", "CV placeholder must be a valid PDF file");

console.log("OK: All portfolio checks passed.");
