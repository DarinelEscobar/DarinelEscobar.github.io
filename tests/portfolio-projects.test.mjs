import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { formatDate, formatPeriod } from "../src/components/Projects/dateUtils.ts";
import { buildProjects } from "../src/content/portfolio/projectUtils.ts";
import { filterProjectsBySource, groupProjectsByYear, selectFeaturedProjects } from "../src/components/Projects/quickViewUtils.ts";

test("featured work follows the chosen order and skips missing projects", () => {
  const projects = [{ id: "B" }, { id: "C" }, { id: "A" }];
  assert.deepEqual(selectFeaturedProjects(projects, ["A", "missing", "B"]), [projects[2], projects[0]]);
});

test("professional projects stay in source order within each year", () => {
  const projects = [
    { name: "Older", source: "experience", end_date: "2025-11-19" },
    { name: "Personal", source: "personal", start_date: "2026-11-19" },
    { name: "A", source: "experience", end_date: "2026-12-22" },
    { name: "B", source: "experience", start_date: "2026-06-10" },
  ];
  const professional = filterProjectsBySource(projects, "experience");
  assert.deepEqual(groupProjectsByYear(professional), [
    ["2026", [projects[2], projects[3]]],
    ["2025", [projects[0]]],
  ]);
});

test("the personal filter selects only personal work without changing the full catalog", () => {
  const items = [
    { name: "A", source: "personal" },
    { name: "B", source: "experience" },
    { name: "C", source: "personal" },
  ];
  assert.deepEqual(filterProjectsBySource(items, "personal"), [items[0], items[2]]);
  assert.deepEqual(filterProjectsBySource(items, "all"), items);
});

test("documented Git dates, translated titles and diagrams stay scoped to their projects", () => {
  const source = [
    { id: "demo", name: "Demo", description: "Demo", role: "Developer", date_source: "git", media: [{ type: "image", url: "es.svg" }] },
    { id: "other", name: "Other", description: "Other", role: "Developer", media: [] },
  ];
  const projects = buildProjects(source, { Demo: { name: "Ejemplo", mediaUrls: ["en.svg"] } }, "experience");
  assert.equal(projects[0].name, "Ejemplo");
  assert.deepEqual(selectFeaturedProjects(projects, ["demo"]), [projects[0]]);
  assert.equal(projects[1].name, "Other");
  assert.equal(projects[0].date_source, "git");
  assert.equal(projects[0].media[0].url, "en.svg");
  assert.equal(projects[1].date_source, undefined);
});

test("all project IDs are unique across the two sources", () => {
  const read = file => JSON.parse(readFileSync(new URL("../data/" + file, import.meta.url), "utf8"));
  const portfolio = [
    ...read("experience.json").experience.projects,
    ...read("projects.json").projects.personal_projects,
  ];
  const ids = portfolio.map(project => project.id);
  assert.equal(new Set(ids).size, portfolio.length);
  assert.ok(ids.every(id => id && /^[a-z0-9-]+$/.test(id)));
  assert.equal(selectFeaturedProjects(portfolio, ["ecobrush", "fitlog", "resident-check"]).length, 3);
});

test("a contribution period uses localized months, with exact UTC days available", () => {
  const fitlog = { start_date: "2025-04-21", end_date: "2026-10-25", date_source: "git" };
  assert.equal(formatPeriod(fitlog, "es-MX", "month"), "Abril de 2025 – Octubre de 2026");
  assert.equal(formatPeriod(fitlog, "en-US", "month"), "April 2025 – October 2026");
  assert.equal(formatDate(fitlog.start_date, "es-MX", "day"), "21 de abril de 2025");
  assert.equal(formatDate(fitlog.end_date, "en-US", "day"), "October 25, 2026");
  assert.equal(formatPeriod({ start_date: "2025-04-11", end_date: "2025-04-14" }, "en-US"), "Apr 2025");
});

test("missing, malformed and reversed dates do not produce misleading periods", () => {
  for (const start_date of [undefined, "", "2025-02-30", "N/A", "2027-01-01"]) {
    assert.equal(formatPeriod({ start_date, end_date: "2026-10-25" }, "es-MX"), "");
  }
  assert.equal(formatPeriod({}, "en-US"), "");
});
