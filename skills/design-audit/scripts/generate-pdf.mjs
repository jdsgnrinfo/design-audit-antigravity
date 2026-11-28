#!/usr/bin/env node
/**
 * Formal Minimalist Landscape PDF Generator for `design-audit` skill.
 * Zero external dependencies — renders structured JSON audit data into
 * Swiss-editorial landscape HTML and compiles to PDF via Chrome/Edge headless.
 *
 * Usage:
 *   node generate-pdf.mjs <input.json> <output.pdf>
 */

import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";

const PRESET_THEMES = {
  "obsidian-editorial": {
    name: "Obsidian Editorial (Negro tinta + Marfil + Terracota)",
    bg: "#FAFAF8",
    surface: "#FFFFFF",
    coverBg: "#111315",
    coverText: "#F7F7F5",
    primary: "#141619",
    accent: "#C85A32",
    muted: "#646A73",
    border: "#E5E7EB",
    softBg: "#F3F4F2",
  },
  "swiss-navy": {
    name: "Swiss Navy (Azul marino + Blanco puro + Azul cobalto)",
    bg: "#FFFFFF",
    surface: "#FFFFFF",
    coverBg: "#0F1C2E",
    coverText: "#F8FAFC",
    primary: "#0F1C2E",
    accent: "#2563EB",
    muted: "#5B6574",
    border: "#E2E8F0",
    softBg: "#F4F7FB",
  },
  "monochrome-gallery": {
    name: "Monochrome Gallery (Escala de grises arquitectónica)",
    bg: "#FFFFFF",
    surface: "#FFFFFF",
    coverBg: "#18181B",
    coverText: "#FAFAFA",
    primary: "#18181B",
    accent: "#3F3F46",
    muted: "#71717A",
    border: "#E4E4E7",
    softBg: "#F4F4F5",
  },
  "forest-minimal": {
    name: "Forest Minimal (Verde bosque + Arena + Oro viejo)",
    bg: "#FBFAF7",
    surface: "#FFFFFF",
    coverBg: "#142822",
    coverText: "#F5F3EE",
    primary: "#142822",
    accent: "#A8843E",
    muted: "#5F6B66",
    border: "#E6E2D8",
    softBg: "#F3F0E8",
  },
  "studio-slate": {
    name: "Studio Slate (Grafito suave + Blanco + Índigo)",
    bg: "#FAFAFC",
    surface: "#FFFFFF",
    coverBg: "#1E222D",
    coverText: "#F8FAFC",
    primary: "#1E222D",
    accent: "#4F46E5",
    muted: "#64748B",
    border: "#E2E8F0",
    softBg: "#F1F5F9",
  },
};

function escapeHtml(value) {
  if (value === null || value === undefined) return "";
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function resolveTheme(themeInput = {}) {
  const presetKey =
    typeof themeInput === "string"
      ? themeInput
      : themeInput.preset || "obsidian-editorial";
  const base = PRESET_THEMES[presetKey] || PRESET_THEMES["obsidian-editorial"];
  if (typeof themeInput === "string") return base;
  return {
    ...base,
    ...(themeInput.bg ? { bg: themeInput.bg } : {}),
    ...(themeInput.surface ? { surface: themeInput.surface } : {}),
    ...(themeInput.coverBg ? { coverBg: themeInput.coverBg } : {}),
    ...(themeInput.coverText ? { coverText: themeInput.coverText } : {}),
    ...(themeInput.primary ? { primary: themeInput.primary } : {}),
    ...(themeInput.accent ? { accent: themeInput.accent } : {}),
    ...(themeInput.muted ? { muted: themeInput.muted } : {}),
    ...(themeInput.border ? { border: themeInput.border } : {}),
    ...(themeInput.softBg ? { softBg: themeInput.softBg } : {}),
  };
}

function severityMeta(sev = "") {
  const s = String(sev).toUpperCase();
  if (s.includes("CRÍTICO") || s.includes("CRITICO")) {
    return { label: "CRÍTICO", cls: "sev-critical" };
  }
  if (s.includes("ALTO")) {
    return { label: "ALTO", cls: "sev-high" };
  }
  if (s.includes("MEDIO")) {
    return { label: "MEDIO", cls: "sev-medium" };
  }
  return { label: "MEJORA", cls: "sev-low" };
}

function statusMeta(status = "") {
  const s = String(status).toLowerCase();
  if (s.includes("aprob") || s.includes("sólido") || s.includes("solido")) {
    return { label: status || "Aprobada", cls: "st-good" };
  }
  if (s.includes("crític") || s.includes("critic") || s.includes("rediseñ")) {
    return { label: status || "Corrección crítica", cls: "st-bad" };
  }
  return { label: status || "Con observaciones", cls: "st-warn" };
}

function scoreStatus(score) {
  if (score === null || score === undefined || score === "N/A") {
    return { label: "N/A", cls: "st-na", pct: 0 };
  }
  const n = Number(score);
  if (Number.isNaN(n)) return { label: String(score), cls: "st-na", pct: 0 };
  if (n >= 80) return { label: "Sólido", cls: "st-good", pct: Math.min(100, n) };
  if (n >= 60) return { label: "Mejorable", cls: "st-warn", pct: n };
  return { label: "Crítico", cls: "st-bad", pct: Math.max(0, n) };
}

function renderFooter(preparedBy, dateStr, pageNum, totalPages) {
  return `
    <footer class="page-footer">
      <span>${escapeHtml(preparedBy || "Auditoría Identidad - UX/UI")}</span>
      <span>${escapeHtml(dateStr || new Date().toISOString().slice(0, 10))} &nbsp;&nbsp; ${String(pageNum).padStart(2, "0")} / ${String(totalPages).padStart(2, "0")}</span>
    </footer>
  `;
}

function chunkArray(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function buildHtml(data) {
  const theme = resolveTheme(data.theme);
  const meta = data.meta || {};
  const summary = data.summary || {};
  const audience = data.audienceDiagnosis || {};
  const slides = Array.isArray(data.slides) ? data.slides : [];
  const systemic = Array.isArray(data.systemicPatterns) ? data.systemicPatterns : [];
  const roadmap = data.roadmap || { p0: [], p1: [], p2: [] };

  const projectName = meta.projectName || "Proyecto sin título";
  const preparedBy = meta.preparedBy || "Auditoría Identidad - UX/UI";
  const dateStr = meta.date || new Date().toISOString().slice(0, 10);

  // Build slide finding pages (chunking >4 findings per slide across continuation pages for clean print layout)
  const slidePages = [];
  for (const sl of slides) {
    const findings = Array.isArray(sl.findings) ? sl.findings : [];
    if (findings.length <= 4) {
      slidePages.push({ slide: sl, findings, part: 1, totalParts: 1 });
    } else {
      const chunks = chunkArray(findings, 4);
      chunks.forEach((chunk, idx) => {
        slidePages.push({
          slide: sl,
          findings: chunk,
          part: idx + 1,
          totalParts: chunks.length,
        });
      });
    }
  }

  // Total pages: Cover (1) + Executive Summary (1) + Audience Diagnosis (1) + slidePages + Systemic & Roadmap (1)
  const totalPages = 3 + slidePages.length + 1;
  let currentPage = 1;

  const globalScore = Number(summary.globalScore ?? 0);
  const globalMeta = scoreStatus(globalScore);

  const pillarsHtml = (summary.pillars || [])
    .map((p) => {
      const st = scoreStatus(p.score);
      const scoreText =
        p.score === null || p.score === undefined || p.score === "N/A"
          ? "N/A"
          : `${p.score}/100`;
      return `
        <tr>
          <td class="col-pillar"><strong>${escapeHtml(p.name)}</strong></td>
          <td class="col-weight">${escapeHtml(p.weight || "")}</td>
          <td class="col-score">
            <div class="score-cell">
              <span class="score-num">${escapeHtml(scoreText)}</span>
              <div class="bar-track"><div class="bar-fill ${st.cls}" style="width:${st.pct}%"></div></div>
            </div>
          </td>
          <td class="col-st"><span class="pill ${st.cls}">${escapeHtml(st.label)}</span></td>
          <td class="col-note">${escapeHtml(p.mainFinding || "")}</td>
        </tr>
      `;
    })
    .join("");

  const slidePagesHtml = slidePages
    .map(({ slide, findings, part, totalParts }) => {
      currentPage += 1;
      const st = statusMeta(slide.status);
      const partSuffix =
        totalParts > 1 ? ` (Parte ${part}/${totalParts})` : "";
      const strengths = Array.isArray(slide.strengths) ? slide.strengths : [];
      const strengthsHtml =
        part === 1 && strengths.length > 0
          ? `<div class="strengths-strip"><span class="strip-label">FORTALEZAS</span><div class="strip-items">${strengths
              .map((s) => `<span class="strength-chip">${escapeHtml(s)}</span>`)
              .join("")}</div></div>`
          : "";

      const rowsHtml =
        findings.length > 0
          ? findings
              .map((f) => {
                const sv = severityMeta(f.severity);
                return `
                  <tr>
                    <td class="f-id">
                      <div class="id-code">${escapeHtml(f.id || "")}</div>
                      <span class="sev-badge ${sv.cls}">${sv.label}</span>
                      <div class="pillar-tag">${escapeHtml(f.pillar || "")}</div>
                    </td>
                    <td class="f-ev">${escapeHtml(f.evidence || "")}</td>
                    <td class="f-law"><strong>${escapeHtml(f.law || "")}</strong></td>
                    <td class="f-imp">${escapeHtml(f.impact || "")}</td>
                    <td class="f-fix">${escapeHtml(f.fix || "")}</td>
                  </tr>
                `;
              })
              .join("")
          : `<tr><td colspan="5" class="empty-row">Sin hallazgos críticos ni observaciones bloqueantes en esta vista.</td></tr>`;

      return `
        <section class="page">
          <main class="page-body">
            <div class="slide-header-group">
              <div class="slide-title-row">
                <div>
                  <div class="eyebrow">${escapeHtml(slide.label || "VISTA")}${escapeHtml(partSuffix)}</div>
                  <h2 class="slide-heading">${escapeHtml(slide.title || "Análisis de pantalla / diapositiva")}</h2>
                </div>
                <span class="pill pill-lg ${st.cls}">${escapeHtml(st.label)}</span>
              </div>
              ${strengthsHtml}
            </div>
            <table class="findings-table">
              <thead>
                <tr>
                  <th style="width:12%">ID / Severidad</th>
                  <th style="width:22%">Evidencia Visual</th>
                  <th style="width:18%">Ley / Norma Infringida</th>
                  <th style="width:22%">Impacto (Usuario / Edad)</th>
                  <th style="width:26%">Solución Técnica Concreta</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </main>
          ${renderFooter(preparedBy, dateStr, currentPage, totalPages)}
        </section>
      `;
    })
    .join("");

  const execPageNum = 2;
  const audiencePageNum = 3;
  const finalPageNum = totalPages;

  const renderRoadmapList = (items = []) =>
    items.length > 0
      ? `<ul class="rm-list">${items
          .map((item) => `<li>${escapeHtml(item)}</li>`)
          .join("")}</ul>`
      : `<p class="rm-empty">Sin elementos registrados en esta prioridad.</p>`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<title>Auditoría de Diseño — ${escapeHtml(projectName)}</title>
<style>
  :root {
    --bg: ${theme.bg};
    --surface: ${theme.surface};
    --cover-bg: ${theme.coverBg};
    --cover-text: ${theme.coverText};
    --primary: ${theme.primary};
    --accent: ${theme.accent};
    --muted: ${theme.muted};
    --border: ${theme.border};
    --soft-bg: ${theme.softBg};
  }

  @page {
    size: 297mm 210mm;
    margin: 0;
  }

  * {
    box-sizing: border-box;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  html, body {
    margin: 0;
    padding: 0;
    font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif;
    color: var(--primary);
    background: var(--bg);
    font-size: 9.5pt;
    line-height: 1.42;
  }

  .page {
    width: 297mm;
    height: 210mm;
    padding: 15mm 18mm 12mm 18mm;
    background: var(--bg);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-after: always;
    break-after: page;
    overflow: hidden;
    position: relative;
  }

  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* COVER PAGE */
  .page-cover {
    background: var(--cover-bg);
    color: var(--cover-text);
    padding: 20mm 22mm 16mm 22mm;
  }

  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 8.5pt;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.78;
    padding-bottom: 6mm;
  }

  .cover-accent-bar {
    width: 26mm;
    height: 1.4mm;
    background: var(--accent);
    margin-bottom: 7mm;
  }

  .cover-main {
    margin: auto 0;
    max-width: 215mm;
  }

  .cover-kicker {
    font-size: 9pt;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--accent);
    font-weight: 600;
    margin-bottom: 1.8mm;
  }

  .cover-title {
    font-size: 34pt;
    font-weight: 700;
    line-height: 1.08;
    letter-spacing: -0.025em;
    margin: 0 0 2.8mm 0;
  }

  .cover-subtitle {
    font-size: 12.5pt;
    font-weight: 400;
    opacity: 0.82;
    max-width: 185mm;
    margin: 0;
    line-height: 1.45;
  }

  .cover-meta-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8mm;
    padding-top: 6mm;
  }

  .cm-label {
    font-size: 7.2pt;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    opacity: 0.6;
    margin-bottom: 1.5mm;
  }

  .cm-val {
    font-size: 9.2pt;
    font-weight: 500;
    line-height: 1.35;
  }

  /* RUNNING FOOTER (CLEAN, NO DIVIDER LINES) */
  .page-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    padding: 2mm 0 3mm 0;
    min-height: 0;
  }

  .page-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 3mm;
    font-size: 7.5pt;
    color: var(--muted);
  }

  /* TYPOGRAPHY — PROXIMITY: TITLE+SUBTITLE TIGHT, BODY SEPARATED */
  .eyebrow {
    font-size: 7.5pt;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--accent);
    font-weight: 700;
    margin-bottom: 1mm;
  }

  h2 {
    margin: 0 0 11mm 0;
    font-size: 16.5pt;
    font-weight: 700;
    letter-spacing: -0.02em;
    color: var(--primary);
  }

  h2.has-subtitle {
    margin-bottom: 1.8mm;
  }

  /* EXECUTIVE SUMMARY — PURE EDITORIAL GRID (NO CARDS) */
  .exec-top {
    display: grid;
    grid-template-columns: 68mm 1fr;
    gap: 14mm;
    margin-bottom: 11mm;
    align-items: start;
  }

  .score-hero {
    background: transparent;
    color: var(--primary);
    padding: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
  }

  .score-hero-num {
    font-size: 40pt;
    font-weight: 700;
    line-height: 0.98;
    letter-spacing: -0.035em;
    color: var(--primary);
    margin-top: 1.5mm;
  }

  .score-hero-denom {
    font-size: 14pt;
    color: var(--muted);
    font-weight: 400;
  }

  .score-hero-verdict {
    font-size: 8.6pt;
    color: var(--muted);
    margin-top: 4mm;
    line-height: 1.45;
  }

  .profile-card {
    background: transparent;
    border: none;
    border-radius: 0;
    padding: 1mm 0 0 0;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 5.5mm 9mm;
  }

  .pc-label {
    font-size: 7pt;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
    margin-bottom: 1.5mm;
  }

  .pc-val {
    font-size: 8.6pt;
    font-weight: 500;
    color: var(--primary);
  }

  /* TABLES — CLEAN EDITORIAL (NO OUTER CARD BOX) */
  table {
    width: 100%;
    border-collapse: collapse;
    background: transparent;
    border: none;
  }

  th {
    text-align: left;
    font-size: 7.4pt;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    background: transparent;
    padding: 0 3.5mm 3.8mm 0;
    border-bottom: 1px solid var(--border);
    font-weight: 600;
  }

  td {
    padding: 3.4mm 3.5mm 3.4mm 0;
    border-bottom: 1px solid var(--border);
    vertical-align: top;
    font-size: 8.4pt;
    line-height: 1.42;
  }

  tr:last-child td {
    border-bottom: none;
  }

  .score-cell {
    display: flex;
    align-items: center;
    gap: 2.5mm;
  }

  .score-num {
    font-weight: 700;
    min-width: 13mm;
    font-variant-numeric: tabular-nums;
  }

  .bar-track {
    flex: 1;
    height: 2.2mm;
    background: var(--soft-bg);
    border-radius: 99px;
    overflow: hidden;
  }

  .bar-fill {
    height: 100%;
    border-radius: 99px;
  }

  .bar-fill.st-good { background: #15803D; }
  .bar-fill.st-warn { background: #B45309; }
  .bar-fill.st-bad { background: #B91C1C; }
  .bar-fill.st-na { background: #94A3B8; }

  /* PILLS & SEVERITY BADGES */
  .pill {
    display: inline-block;
    padding: 0.8mm 2.4mm;
    border-radius: 99px;
    font-size: 7.2pt;
    font-weight: 600;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }

  .pill-lg {
    padding: 1.4mm 3.5mm;
    font-size: 8pt;
  }

  .st-good { background: #DCFCE7; color: #166534; }
  .st-warn { background: #FEF3C7; color: #92400E; }
  .st-bad  { background: #FEE2E2; color: #991B1B; }
  .st-na   { background: #F1F5F9; color: #475569; }

  .sev-badge {
    display: inline-block;
    padding: 0.6mm 2mm;
    border-radius: 1.2mm;
    font-size: 6.8pt;
    font-weight: 700;
    letter-spacing: 0.06em;
    margin-top: 1mm;
  }

  .sev-critical { background: #991B1B; color: #FFFFFF; }
  .sev-high     { background: #C2410C; color: #FFFFFF; }
  .sev-medium   { background: #FEF3C7; color: #92400E; border: 1px solid #F59E0B; }
  .sev-low      { background: #E0F2FE; color: #075985; }

  /* AUDIENCE DIAGNOSIS — OPEN EDITORIAL COLUMNS (NO CARDS) */
  .cards-3 {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14mm;
    flex: 1;
    margin-top: 4mm;
  }

  .editorial-card {
    background: transparent;
    border: none;
    border-radius: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .ec-num {
    font-size: 19pt;
    font-weight: 700;
    color: var(--accent);
    opacity: 0.5;
    line-height: 1;
    margin-bottom: 1.4mm;
  }

  .ec-title {
    font-size: 11pt;
    font-weight: 700;
    margin: 0 0 5.5mm 0;
  }

  .ec-text {
    font-size: 8.9pt;
    color: var(--primary);
    line-height: 1.58;
    margin: 0;
    white-space: pre-line;
  }

  .age-banner {
    background: transparent;
    border: none;
    padding: 0;
    margin-bottom: 14mm;
    font-size: 8.8pt;
    color: var(--muted);
  }

  /* SLIDE AUDIT PAGES */
  .slide-header-group {
    margin-bottom: 10.5mm;
  }

  .slide-title-row {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 2mm;
  }

  .slide-heading {
    margin: 0;
    font-size: 15pt;
  }

  .strengths-strip {
    display: flex;
    align-items: baseline;
    gap: 3mm;
    background: transparent;
    border: none;
    padding: 0;
    margin-top: 1.5mm;
  }

  .strip-label {
    font-size: 7pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    color: var(--accent);
    white-space: nowrap;
  }

  .strip-items {
    display: flex;
    flex-wrap: wrap;
    gap: 1.5mm 4mm;
  }

  .strength-chip {
    font-size: 8.2pt;
    color: var(--muted);
    background: transparent;
    border: none;
    padding: 0;
  }

  .strength-chip::before {
    content: "• ";
    color: var(--accent);
  }

  .findings-table td {
    font-size: 8pt;
    padding: 2.8mm 3mm 2.8mm 0;
  }

  .id-code {
    font-family: "Consolas", "SFMono-Regular", monospace;
    font-size: 7.8pt;
    font-weight: 700;
    color: var(--primary);
  }

  .pillar-tag {
    font-size: 7pt;
    color: var(--muted);
    margin-top: 1.2mm;
  }

  .empty-row {
    text-align: center;
    color: var(--muted);
    padding: 8mm !important;
    font-style: italic;
  }

  /* SYSTEMIC & ROADMAP — CLEAN COLUMNS (NO CARDS) */
  .final-grid {
    display: grid;
    grid-template-columns: 86mm 1fr;
    gap: 14mm;
    flex: 1;
    min-height: 0;
    margin-top: 4mm;
  }

  .systemic-box {
    background: transparent;
    border: none;
    border-radius: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 5.5mm;
  }

  .sys-item {
    border-left: none;
    padding-left: 0;
  }

  .sys-title {
    font-size: 8.8pt;
    font-weight: 700;
    margin-bottom: 1.8mm;
  }

  .sys-desc {
    font-size: 8.2pt;
    color: var(--muted);
    line-height: 1.48;
  }

  .roadmap-cols {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 9mm;
  }

  .rm-col {
    background: transparent;
    border: none;
    border-radius: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
  }

  .rm-head {
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    padding-bottom: 0;
    margin-bottom: 5mm;
    border-bottom: none;
  }

  .rm-p0 .rm-head { color: #991B1B; }
  .rm-p1 .rm-head { color: #B45309; }
  .rm-p2 .rm-head { color: var(--accent); }

  .rm-list {
    margin: 0;
    padding-left: 4mm;
    font-size: 8pt;
    line-height: 1.48;
  }

  .rm-list li {
    margin-bottom: 3mm;
  }

  .rm-empty {
    font-size: 8pt;
    color: var(--muted);
    font-style: italic;
  }
</style>
</head>
<body>

  <!-- PAGE 1: COVER -->
  <section class="page page-cover">
    <div class="cover-top">
      <span>REPORTE TÉCNICO DE AUDITORÍA DE DISEÑO</span>
      <span>${escapeHtml(dateStr)}</span>
    </div>
    <div class="cover-main">
      <div class="cover-accent-bar"></div>
      <div class="cover-kicker">${escapeHtml(meta.deliverableType || "Evaluación Integral UI / Marca / Gráfica")}</div>
      <h1 class="cover-title">${escapeHtml(projectName)}</h1>
      <p class="cover-subtitle">${escapeHtml(meta.objective || "Diagnóstico técnico exhaustivo basado en leyes de diseño gráfico, heurísticas UI/UX, accesibilidad WCAG 2.2 y ergonomía por rango etario.")}</p>
    </div>
    <div class="cover-meta-grid">
      <div>
        <div class="cm-label">Sector / Contexto</div>
        <div class="cm-val">${escapeHtml(meta.sector || "No especificado")}</div>
      </div>
      <div>
        <div class="cm-label">Audiencia y Edades</div>
        <div class="cm-val">${escapeHtml(meta.audienceAges || "Público general")}</div>
      </div>
      <div>
        <div class="cm-label">Soportes Evaluados</div>
        <div class="cm-val">${escapeHtml(meta.touchpoints || "Digital / Impreso")}</div>
      </div>
      <div>
        <div class="cm-label">Preparado por</div>
        <div class="cm-val">${escapeHtml(preparedBy)}</div>
      </div>
    </div>
  </section>

  <!-- PAGE 2: EXECUTIVE SUMMARY & SCORECARD -->
  <section class="page">
    <main class="page-body">
      <div class="eyebrow">01 / DIAGNÓSTICO GLOBAL</div>
      <h2>Resumen Ejecutivo y Puntuación por Pilares</h2>
      <div class="exec-top">
        <div class="score-hero">
          <div class="eyebrow" style="color:var(--accent)">ÍNDICE DE MADUREZ</div>
          <div class="score-hero-num">${escapeHtml(globalScore)}<span class="score-hero-denom"> / 100</span></div>
          <div class="score-hero-verdict">${escapeHtml(summary.verdict || globalMeta.label)}</div>
        </div>
        <div class="profile-card">
          <div>
            <div class="pc-label">Entregable</div>
            <div class="pc-val">${escapeHtml(meta.deliverableType || "-")}</div>
          </div>
          <div>
            <div class="pc-label">Alcance Auditado</div>
            <div class="pc-val">${escapeHtml(meta.scope || `${slides.length} vistas analizadas`)}</div>
          </div>
          <div>
            <div class="pc-label">Tono Esperado</div>
            <div class="pc-val">${escapeHtml(meta.brandTone || "-")}</div>
          </div>
          <div>
            <div class="pc-label">Audiencia y Edades</div>
            <div class="pc-val">${escapeHtml(meta.audienceAges || "-")}</div>
          </div>
          <div>
            <div class="pc-label">Soportes</div>
            <div class="pc-val">${escapeHtml(meta.touchpoints || "-")}</div>
          </div>
          <div>
            <div class="pc-label">Rigor Accesibilidad</div>
            <div class="pc-val">${escapeHtml(meta.accessibilityTarget || "WCAG 2.2 AA")}</div>
          </div>
        </div>
      </div>

      <table>
        <thead>
          <tr>
            <th style="width:24%">Pilar de Auditoría</th>
            <th style="width:8%">Peso</th>
            <th style="width:20%">Puntuación</th>
            <th style="width:11%">Estado</th>
            <th style="width:37%">Hallazgo Principal</th>
          </tr>
        </thead>
        <tbody>${pillarsHtml}</tbody>
      </table>
    </main>
    ${renderFooter(preparedBy, dateStr, execPageNum, totalPages)}
  </section>

  <!-- PAGE 3: AUDIENCE & AGE DIAGNOSIS -->
  <section class="page">
    <main class="page-body">
      <div class="eyebrow">02 / ADECUACIÓN HUMANA Y CONTEXTUAL</div>
      <h2 class="has-subtitle">Diagnóstico frente a la Audiencia, Edades y Soportes</h2>
      <div class="age-banner">
        <strong>Perfil Evaluado:</strong> ${escapeHtml(meta.audienceAges || "No especificado")} &mdash; <strong>Soportes:</strong> ${escapeHtml(meta.touchpoints || "No especificado")}
      </div>
      <div class="cards-3">
        <div class="editorial-card">
          <div class="ec-num">01</div>
          <h3 class="ec-title">Alineación Perceptual y Tono</h3>
          <p class="ec-text">${escapeHtml(audience.perceptualAlignment || "Sin observaciones adicionales.")}</p>
        </div>
        <div class="editorial-card">
          <div class="ec-num">02</div>
          <h3 class="ec-title">Ergonomía Visual, Cognitiva y Motriz</h3>
          <p class="ec-text">${escapeHtml(audience.ergonomics || "Sin observaciones adicionales.")}</p>
        </div>
        <div class="editorial-card">
          <div class="ec-num">03</div>
          <h3 class="ec-title">Comportamiento en Soportes Reales</h3>
          <p class="ec-text">${escapeHtml(audience.mediumReadiness || "Sin observaciones adicionales.")}</p>
        </div>
      </div>
    </main>
    ${renderFooter(preparedBy, dateStr, audiencePageNum, totalPages)}
  </section>

  <!-- SLIDE-BY-SLIDE / SCREEN-BY-SCREEN PAGES -->
  ${slidePagesHtml}

  <!-- FINAL PAGE: SYSTEMIC PATTERNS & PRIORITIZED ROADMAP -->
  <section class="page">
    <main class="page-body">
      <div class="eyebrow">04 / PLAN DE ACCIÓN EJECUTIVO</div>
      <h2>Patrones Sistémicos y Hoja de Ruta Priorizada</h2>
      <div class="final-grid">
        <div class="systemic-box">
          <div class="eyebrow" style="margin-bottom:1.5mm">PATRONES SISTÉMICOS TRANSVERSALES</div>
          ${
            systemic.length > 0
              ? systemic
                  .map(
                    (s) => `
                  <div class="sys-item">
                    <div class="sys-title">${escapeHtml(s.title || "")}</div>
                    <div class="sys-desc">${escapeHtml(s.description || "")}</div>
                  </div>
                `
                  )
                  .join("")
              : `<p class="rm-empty">No se detectaron patrones sistémicos repetitivos.</p>`
          }
        </div>
        <div class="roadmap-cols">
          <div class="rm-col rm-p0">
            <div class="rm-head">P0 &bull; Bloqueantes</div>
            ${renderRoadmapList(roadmap.p0)}
          </div>
          <div class="rm-col rm-p1">
            <div class="rm-head">P1 &bull; Alto Impacto</div>
            ${renderRoadmapList(roadmap.p1)}
          </div>
          <div class="rm-col rm-p2">
            <div class="rm-head">P2 &bull; Pulido Senior</div>
            ${renderRoadmapList(roadmap.p2)}
          </div>
        </div>
      </div>
    </main>
    ${renderFooter(preparedBy, dateStr, finalPageNum, totalPages)}
  </section>

</body>
</html>`;
}

function findBrowserExecutable() {
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  throw new Error(
    "No se encontró Chrome ni Microsoft Edge para renderizar el PDF."
  );
}

function main() {
  const [, , inputPath, outputPath] = process.argv;
  if (!inputPath || !outputPath) {
    console.error("Uso: node generate-pdf.mjs <input.json> <output.pdf>");
    process.exit(1);
  }

  const absInput = path.resolve(inputPath);
  const absOutput = path.resolve(outputPath);
  const raw = fs.readFileSync(absInput, "utf8");
  const data = JSON.parse(raw);

  fs.mkdirSync(path.dirname(absOutput), { recursive: true });

  const html = buildHtml(data);
  const tmpHtml = path.join(
    os.tmpdir(),
    `design-audit-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.html`
  );
  fs.writeFileSync(tmpHtml, html, "utf8");

  try {
    const browser = findBrowserExecutable();
    const fileUrl = `file:///${tmpHtml.replace(/\\/g, "/")}`;
    execFileSync(
      browser,
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--no-pdf-header-footer",
        `--print-to-pdf=${absOutput}`,
        fileUrl,
      ],
      { stdio: "pipe", timeout: 60000 }
    );
  } finally {
    if (fs.existsSync(tmpHtml)) {
      fs.unlinkSync(tmpHtml);
    }
  }

  if (!fs.existsSync(absOutput) || fs.statSync(absOutput).size < 1000) {
    throw new Error(`El PDF no se generó correctamente en: ${absOutput}`);
  }

  const sizeKb = (fs.statSync(absOutput).size / 1024).toFixed(1);
  console.log(`PDF_OK: ${absOutput} (${sizeKb} KB)`);
}

main();
