import assert from "node:assert/strict";
import test from "node:test";

import { duas, modules, timeline } from "../lib/content";

test("learning modules have unique slugs and required display fields", () => {
  const slugs = modules.map((module) => module.slug);

  assert.equal(new Set(slugs).size, slugs.length);
  assert.ok(modules.length > 0);

  for (const module of modules) {
    assert.ok(module.slug.length > 0);
    assert.ok(module.title.length > 0);
    assert.ok(module.kind.length > 0);
    assert.ok(module.description.length > 0);
  }
});

test("timeline entries have unique slugs is not applicable; required timeline fields exist", () => {
  assert.ok(timeline.length > 0);

  for (const event of timeline) {
    assert.ok(event.year.length > 0);
    assert.ok(event.title.length > 0);
    assert.ok(event.text.length > 0);
    assert.ok(event.tag.length > 0);
  }
});

test("dua entries include Arabic text, translation and source", () => {
  assert.ok(duas.length > 0);

  for (const dua of duas) {
    assert.ok(dua.title.length > 0);
    assert.ok(dua.arabic.length > 0);
    assert.ok(dua.translit.length > 0);
    assert.ok(dua.meaning.length > 0);
    assert.ok(dua.source.length > 0);
  }
});
