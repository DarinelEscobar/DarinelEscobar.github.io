import { test } from "node:test";
import assert from "node:assert/strict";
import { readPreference, writePreference } from "../src/lib/preferences.ts";

test("blocked browser storage still allows preference changes for this visit", t => {
  globalThis.window = {
    get localStorage() { throw new DOMException("Blocked", "SecurityError"); },
  };
  t.after(() => { delete globalThis.window; });

  assert.equal(readPreference("language"), null);
  writePreference("language", "es");
  assert.equal(readPreference("language"), "es");
  writePreference("language", "en");
  assert.equal(readPreference("language"), "en");
});

test("a failed write overrides stale storage until persistence works again", t => {
  const saved = new Map([["project-view", "list"]]);
  const storage = {
    getItem: key => saved.get(key) ?? null,
    setItem() { throw new DOMException("Full", "QuotaExceededError"); },
  };
  globalThis.window = { localStorage: storage };
  t.after(() => { delete globalThis.window; });

  assert.equal(readPreference("project-view"), "list");
  writePreference("project-view", "grid");
  assert.equal(readPreference("project-view"), "grid");
  storage.setItem = (key, value) => saved.set(key, value);
  writePreference("project-view", "grid");
  assert.equal(saved.get("project-view"), "grid");
  saved.set("project-view", "list");
  assert.equal(readPreference("project-view"), "list");
});
