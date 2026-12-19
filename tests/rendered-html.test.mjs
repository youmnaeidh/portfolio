import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";

// Test the exact static export uploaded by the GitHub Pages workflow.
// The homepage is generated from app/page.tsx, never edited separately.
const html = readFileSync(new URL("../dist/client/index.html", import.meta.url), "utf8");

test("the published page identifies Yomna and exposes selected work", () => {
  assert.match(html, /<html lang="en">/);
  assert.match(html, /<title>Yomna Alhejaili/);
  assert.match(html, /<h1>Yomna Alhejaili<\/h1>/);
  assert.match(html, /id="work"/);
  assert.match(html, /Madinah Operations Intelligence/);
  assert.match(html, /EventBoard v2/);
});

test("a recruiter can reach projects and download the published CV", () => {
  assert.match(html, /href="\/portfolio\/projects\/madinah\/"/);
  assert.match(html, /href="\/portfolio\/projects\/eventboard\/"/);
  assert.match(html, /href="https:\/\/github\.com\/youmnaeidh\/Madinah-Operations-Intelligence"/);
  assert.match(html, /href="https:\/\/github\.com\/youmnaeidh\/EventBoard"/);
  assert.match(html, /href="https:\/\/youmnaeidh\.github\.io\/EventBoard\/"/);
  assert.match(html, /href="\/portfolio\/Yomna-Alhejaili-CV\.pdf"/);
  assert.ok(existsSync(new URL("../dist/client/Yomna-Alhejaili-CV.pdf", import.meta.url)));
});

test("EventBoard case study distinguishes team origins, independent rebuild and verified evidence", () => {
  const url = new URL("../dist/client/projects/eventboard/index.html", import.meta.url);
  assert.ok(existsSync(url));
  const page = readFileSync(url, "utf8");
  assert.match(page, /EventBoard v2 — Case Study/);
  assert.match(page, /team graduation project/);
  assert.doesNotMatch(page, /2023\s*[→–-]\s*2026/, "Avoid the misleading multi-year EventBoard span");
  assert.match(page, /Team graduation project → independent full-stack platform/);
  assert.match(page, /independently/);
  for (const fact of ["89 tests", "3 seats", "synthetic", "10.23", "18.29", "800 synthetic events"]) {
    assert.ok(page.toLowerCase().includes(fact.toLowerCase()), `${fact} must be disclosed`);
  }
  for (const screenshot of ["home-desktop.png", "event-detail.png", "booking-confirmation.png", "home-mobile.png", "organizer-desktop.png"]) {
    assert.ok(page.includes(screenshot), `${screenshot} must be shown`);
  }
  assert.equal((page.match(/<figure><a href="https:\/\/github\.com\/youmnaeidh\/EventBoard\/blob\/main\/docs\/screenshots\//g) ?? []).length, 4);
  assert.match(page, /aria-label="Four EventBoard project screenshots"/);
  assert.match(page, /id="gallery-prev" aria-label="Previous screenshot"/);
  assert.match(page, /id="gallery-next" aria-label="Next screenshot"/);
  assert.match(page, /captured before the test cancelled its booking/i);
  assert.match(page, /data-view="booking" aria-pressed="false"/);
  assert.match(page, /data-view="visitor" aria-pressed="true"/);
  assert.match(page, /data-view="organizer" aria-pressed="false"/);
  assert.match(page, /data-view="mobile" aria-pressed="false"/);
  assert.match(page, /EventBoard\/actions\/runs\/39154465651/);
  assert.match(page, /not real-world forecasting accuracy/i);
});

test("the Madinah case study preserves original evidence and revised trade-offs", () => {
  const caseStudyUrl = new URL("../dist/client/projects/madinah/index.html", import.meta.url);
  assert.ok(existsSync(caseStudyUrl));
  const caseStudy = readFileSync(caseStudyUrl, "utf8");
  assert.match(caseStudy, /Madinah Operations Intelligence/);
  assert.match(caseStudy, /Business recommendations/);
  assert.match(caseStudy, /all 39 flagged at a risk score of 0\.40/);
  assert.match(caseStudy, /evaluation threshold of 0\.24/);
  assert.match(caseStudy, /30,000/);
  assert.match(caseStudy, /synthetic data/i);
  assert.doesNotMatch(caseStudy, /technical review \(PR #1\)|merged into main on/, "Avoid implementation timelines in case-study copy");
  assert.match(caseStudy, /documentation\/validation-comparison\.json/);
  assert.match(caseStudy, /ai-model\/AI-MODEL-CARD\.md/);
  assert.match(caseStudy, /ai-model\/reproduce_remediation\.py/);
  assert.match(caseStudy, /The Power BI report, model documentation and/);
  const sourceNote = caseStudy.match(/<p class="status">[\s\S]*?<\/p>/)?.[0] ?? "";
  assert.ok(sourceNote, "Source and methodology note should remain visible");
  assert.doesNotMatch(sourceNote, /<strong>/, "Source note should not inherit metric-sized typography");
  assert.doesNotMatch(caseStudy, /Corrected November 2026 release|EVIDENCE RECEIPT \/ OCT 2026|Revised evaluation \/ Oct 2026/);
  assert.match(caseStudy, /Current evaluation/);
  assert.match(caseStudy, /Madinah-Operations-Intelligence\/blob\/ed3ab0aeea07fdc21623fd761c6dce376fda2105\/ai-model\/model_metrics\.json/);
  assert.doesNotMatch(caseStudy, /PR #1 remains open|open and unmerged/);
  assert.doesNotMatch(caseStudy, /not yet published in that original repository/);
  for (const screenshot of ["01-overview.png", "02-operations.png", "03-ai-insights.png", "04-project-info.png"]) {
    assert.ok(caseStudy.includes(screenshot), screenshot);
  }
  for (const measurement of ["76.6%", "85.3%", "36.6%", "33.6%", "0.6927", "0.6870", "2,250", "2,861"]) {
    assert.ok(caseStudy.includes(measurement), measurement);
  }
  assert.match(caseStudy, /data-version="baseline"/);
  assert.match(caseStudy, /data-version="revised"/);
  assert.match(caseStudy, /aria-pressed/);
});

test("public project case studies omit build and release dates from visible text", () => {
  const datePattern = /\b(?:19|20)\d{2}\b|\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\b/i;
  for (const project of ["madinah", "eventboard"]) {
    const page = readFileSync(new URL(`../dist/client/projects/${project}/index.html`, import.meta.url), "utf8");
    const visibleText = page
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]*>/g, " ");
    assert.doesNotMatch(visibleText, datePattern, `${project}: project copy should be timeless`);
  }
});
test("the homepage footer offers a direct GitHub profile link", () => {
  const source = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /href="https:\/\/github\.com\/youmnaeidh" target="_blank" rel="noopener noreferrer">GitHub/);
  assert.match(html, /href="https:\/\/github\.com\/youmnaeidh"[^>]*>GitHub/);
});

test("Madinah uses the same editorial case-study system as EventBoard", () => {
  const madinah = readFileSync(new URL("../dist/client/projects/madinah/index.html", import.meta.url), "utf8");
  const eventboard = readFileSync(new URL("../dist/client/projects/eventboard/index.html", import.meta.url), "utf8");
  for (const structure of ['class="hero"', 'class="hero-sticky"', 'class="ticket"', 'class="receipt"', 'class="views wrap"', 'class="gallery"', 'class="closing"']) {
    assert.ok(eventboard.includes(structure), "EventBoard lacks "+structure);
    assert.ok(madinah.includes(structure), "Madinah lacks "+structure);
  }
  assert.equal((madinah.match(/<figure><a href="https:\/\/github\.com\/youmnaeidh\/Madinah-Operations-Intelligence\/blob\/main\/screenshots\/corrected-2026-11-02\//g) ?? []).length, 4);
  assert.match(madinah, /aria-label="Four Madinah Power BI project screenshots"/);
  assert.match(madinah, /id="gallery-prev" aria-label="Previous screenshot"/);
  assert.match(madinah, /id="gallery-next" aria-label="Next screenshot"/);
  assert.match(madinah, /data-view="overview" aria-pressed="true"/);
  assert.match(madinah, /data-view="operations" aria-pressed="false"/);
  assert.match(madinah, /data-version="baseline" aria-pressed="false"/);
  assert.match(madinah, /data-version="revised" aria-pressed="true"/);
  assert.match(madinah, /The Power BI overview brings service status, SLA performance and synthetic workload/);
  assert.match(madinah, /not an official municipal system/i);
});

test("the EventBoard screenshot gallery retains four accessible slides", () => {
  assert.equal((html.match(/class="gallery-slide"/g) ?? []).length, 4);
  assert.equal((html.match(/class="gallery-dot"/g) ?? []).length, 4);
  assert.match(html, /aria-label="Previous screenshot"/);
  assert.match(html, /aria-label="Next screenshot"/);
  assert.match(html, /aria-live="polite"/);
});

test("homepage project images are compressed, local and dimensioned", () => {
  const assets = [
    "eventboard-discover.webp",
    "eventboard-events.webp",
    "eventboard-personalized.webp",
    "eventboard-organizer.webp",
    "madinah-overview.webp",
  ];
  for (const asset of assets) {
    assert.match(html, new RegExp(`/portfolio/assets/projects/${asset.replace('.', '\\.')}`));
    assert.ok(existsSync(new URL(`../dist/client/assets/projects/${asset}`, import.meta.url)), asset);
  }
  assert.doesNotMatch(html, /raw\.githubusercontent\.com\/youmnaeidh\/EventBoard\/main\/docs\/screenshots/);
  assert.doesNotMatch(html, /<img[^>]+src="https?:\/\//i, "Portfolio image assets should be self-hosted");
  assert.match(html, /width="1080" height="810"/);
  assert.match(html, /width="1200" height="690"/);
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.featured-case \.case-visual img\{width:100%;height:auto\}/);
});

test("social previews disclose the actual portfolio URL", () => {
  assert.match(html, /<meta name="description"/);
  assert.match(html, /<meta property="og:image"/);
  assert.match(html, /https:\/\/youmnaeidh\.github\.io\/portfolio\/og\.png/);
  assert.match(html, /<meta property="og:image:width" content="1736"/);
  assert.match(html, /<meta property="og:image:height" content="906"/);
  assert.match(html, /href="\/portfolio\/favicon\.svg"/);
  assert.doesNotMatch(html, /href="\/favicon\.svg"/);
});

test("JavaScript dependency preloads stay under the /portfolio/ base path", () => {
  const chunksDir = new URL("../dist/client/_next/static/chunks/", import.meta.url);
  const chunks = readdirSync(chunksDir)
    .filter((filename) => filename.endsWith(".js"))
    .map((filename) => readFileSync(new URL(filename, chunksDir), "utf8"));
  assert.ok(chunks.some((chunk) => chunk.includes('"portfolio/_next/static/chunks/')));
  for (const chunk of chunks) {
    assert.doesNotMatch(chunk, /["']_next\/static\/chunks\//);
  }
});

test("recruiter sees relevant work before background sections", () => {
  assert.match(html, /class="skip-link" href="#main-content">Skip to content<\/a>/);
  assert.match(html, /id="main-content"/);
  const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
  assert.match(layout, /title: "Yomna Alhejaili \| Applied AI & Data Solutions"/);
  assert.match(layout, /description: "Yomna Alhejaili builds practical AI-powered applications and data solutions/);
  assert.ok(html.indexOf('id="work"') < html.indexOf('id="experience"'));
  assert.ok(html.indexOf('id="experience"') < html.indexOf('id="profile"'));
  assert.match(html, /<nav[^>]*>\s*<a href="#work">Work<\/a>/);
  assert.match(html, /I build practical AI-powered applications and data solutions\./);
});

test("project claims carry current test evidence and caveats", () => {
  for (const fact of ["85.3%", "33.6%", "6,057", "611 additional false alerts", "0.6870", "89 release tests"]) {
    assert.ok(html.includes(fact), fact + " should be visible");
  }
  assert.doesNotMatch(html, /69\.3%/);
  assert.match(html, /not an official municipal system/);
  assert.match(html, /tickets are not real reservations/);
  assert.match(html, /645 records whose outcome labels were unavailable at their original cohort cutoffs/);
  assert.doesNotMatch(html, /corrected 645 labels|corrected 645 outcome labels/i);
});

test("capabilities and contact prioritise evidence and accessibility", () => {
  assert.match(html, /Skills demonstrated through project work/);
  assert.match(html, /href="#contact"[^>]*>Contact me/);
  assert.match(html, /id="contact"/);
  assert.match(html, /AWS Certified AI Practitioner/);
  assert.match(html, /McKinsey\.org Forward Program/);
  assert.doesNotMatch(html, /Very good|Foundation<\/span>|class="level l[012]"/);
  assert.match(html, /href="mailto:youmnaeidh@gmail\.com\?subject=Portfolio%20Inquiry"/);
  assert.doesNotMatch(html, /mail\.google\.com\/mail/);
});

test("generated homepage keeps React positioning and does not list preferred job cities", () => {
  const source = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  for (const fact of [
    "APPLIED AI · DATA SOLUTIONS · SOFTWARE ENGINEERING",
    "I’m a Full-Stack Web Development diploma graduate and AWS Certified AI Practitioner. I combine Python, analytics, APIs and application development to turn operational questions into working, evidence-led solutions. My portfolio includes an SLA-risk case study using 30,000 synthetic service reports and an Arabic event platform with tested booking workflows and AI-assisted discovery.",
    "I’m interested in early-career opportunities building applied AI and data solutions, AI-enabled applications and data-backed software. Reach me by email or LinkedIn.",
  ]) {
    assert.ok(source.includes(fact), "React source missing: " + fact);
    assert.ok(html.includes(fact), "Exported homepage missing: " + fact);
  }
  const css = readFileSync(new URL("../app/globals.css", import.meta.url), "utf8");
  assert.match(css, /\.menu-button::before\{content:"Menu"/);
  assert.doesNotMatch(html, /especially in Riyadh or Madinah|Open to junior roles/i);
  assert.match(html, /href="\/portfolio\/_next\/static\//);
  assert.ok(existsSync(new URL("../dist/client/index.rsc", import.meta.url)));
  assert.ok(existsSync(new URL("../dist/client/projects/madinah/index.html", import.meta.url)));
  assert.ok(existsSync(new URL("../dist/client/projects/eventboard/index.html", import.meta.url)));
});

test("each case-study URL has a unique, crawlable social preview", () => {
  for (const [name, expectedImage] of [
    ["eventboard", "EventBoard/main/docs/screenshots/home-desktop.png"],
    ["madinah", "Madinah-Operations-Intelligence/main/screenshots/corrected-2026-11-02/01-overview.png"],
  ]) {
    const page = readFileSync(new URL(`../dist/client/projects/${name}/index.html`, import.meta.url), "utf8");
    assert.match(page, new RegExp(`<link rel="canonical" href="https://youmnaeidh.github.io/portfolio/projects/${name}/"`));
    for (const field of ["og:title", "og:description", "og:url", "og:image"]) {
      assert.ok(page.includes(`property="${field}"`), `${name}: missing ${field}`);
    }
    assert.ok(page.includes(expectedImage), `${name}: missing project-specific preview`);
    assert.match(page, /name="twitter:card" content="summary_large_image"/);
  }
});

test("the live homepage navigation reports the correct menu state and internship title", () => {
  const source = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(source, /aria-label=\{menu \? "Close menu" : "Open menu"\}/);
  assert.match(source, /aria-controls="primary-navigation"/);
  assert.match(html, /General Services Monitor \(Trainee\)/);
});

test("Madinah discloses that its retrospective evaluation is not an untouched holdout", () => {
  const caseStudy = readFileSync(new URL("../dist/client/projects/madinah/index.html", import.meta.url), "utf8");
  assert.match(caseStudy, /retrospective correction after historical test outcomes had already been inspected/);
  assert.match(caseStudy, /not a new untouched holdout/);
});

test("case study hero backdrops use optimized local portfolio images", () => {
  const cases = [
    ["eventboard", "eventboard-discover.webp"],
    ["madinah", "madinah-overview.webp"],
  ];
  for (const [name, image] of cases) {
    const page = readFileSync(new URL(`../dist/client/projects/${name}/index.html`, import.meta.url), "utf8");
    assert.ok(page.includes(`class="backdrop"><img src="/portfolio/assets/projects/${image}"`));
  }
});


test("both case studies reuse the existing YA portfolio monogram", () => {
  const home = readFileSync(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.ok(home.includes('className="wordmark" href="#top" aria-label={t.name}>YA</a>'));
  for (const name of ["eventboard", "madinah"]) {
    const page = readFileSync(new URL(`../dist/client/projects/${name}/index.html`, import.meta.url), "utf8");
    assert.ok(page.includes('class="wordmark" href="/portfolio/" aria-label="Back to portfolio">YA</a>'));
    assert.ok(page.includes("font:700 25px 'Fraunces',Georgia,serif"));
    assert.ok(!page.includes('class="wordmark" href="/portfolio/" aria-label="Back to portfolio">Yomna.</a>'));
  }
});

test("credential cards serve local artwork and only link to public Credly pages", () => {
  const section = html.match(/<section[^>]+id="credentials"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section);
  for (const name of ["aws-ai-practitioner", "mckinsey-forward"]) {
    assert.ok(section.includes('/portfolio/assets/badges/' + name + '.png'));
    assert.ok(existsSync(new URL('../dist/client/assets/badges/' + name + '.png', import.meta.url)));
  }
  const links = [...section.matchAll(/href="([^"]+)"/g)].map(match => new URL(match[1]));
  assert.deepEqual(links.map(link => link.href), [
    "https://www.credly.com/badges/1be40954-dbdc-41a5-bfe4-76a2291e3d2e/linked_in_profile",
    "https://www.credly.com/badges/9951fdec-2c9a-45c7-89d3-3036aeeeb555/linked_in_profile",
  ]);
  for (const link of links) {
    assert.equal(link.origin, "https://www.credly.com");
    assert.match(link.pathname, /^\/badges\/[a-f0-9-]{36}\/linked_in_profile$/);
    assert.equal(link.search, "");
  }
});
