import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "vite";

test("the bilingual catalog includes localized project text and gallery descriptions", async (t) => {
  // Use the app's aliases and JSON imports without opening a port.
  const vite = await createServer({
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => vite.close());
  const { experienceContent } = await vite.ssrLoadModule("/src/content/portfolio/experience.ts");
  const { personalProjectsContent } = await vite.ssrLoadModule("/src/content/portfolio/projects.ts");
  const catalog = (language) => [...experienceContent[language], ...personalProjectsContent[language]];
  const spanish = catalog("es");
  const english = catalog("en");

  assert.deepEqual(spanish.map(p => p.id), english.map(p => p.id));
  assert.ok(spanish.flatMap(p => p.media).length >= 92);

  function localized(es, en, field) {
    assert.ok(es?.trim() && en?.trim(), field + " needs text in both languages");
    assert.notEqual(es.trim(), en.trim(), field + " appears to use its fallback");
  }

  spanish.forEach((es, index) => {
    const en = english[index];
    for (const key of ["description", "Project_Overview", "role"]) {
      localized(es[key], en[key], es.id + " " + key);
    }
    localized(es.quick_view.summary, en.quick_view.summary, es.id + " summary");
    assert.equal(es.media.length, en.media.length, es.id);
    es.media.forEach((item, i) => {
      localized(item.description, en.media[i].description, es.id + " media " + (i + 1));
    });
  });
});
