import { test } from "node:test";
import assert from "node:assert/strict";
import { buildProjects } from "../src/content/portfolio/projectUtils.ts";
import { filterProjectsBySource, groupProjectsByYear, selectFeaturedProjects } from "../src/components/Projects/quickViewUtils.ts";

test("featured work follows the chosen order and skips missing projects", () => {
  const projects = [{ name: "B" }, { name: "C" }, { name: "A" }];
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
    { name: "Demo", description: "Demo", role: "Developer", date_source: "git", media: [{ type: "image", url: "es.svg" }] },
    { name: "Other", description: "Other", role: "Developer", media: [] },
  ];
  const projects = buildProjects(source, { Demo: { name: "Ejemplo", mediaUrls: ["en.svg"] } }, "experience");
  assert.equal(projects[0].name, "Ejemplo");
  assert.equal(projects[1].name, "Other");
  assert.equal(projects[0].date_source, "git");
  assert.equal(projects[0].media[0].url, "en.svg");
  assert.equal(projects[1].date_source, undefined);
});
