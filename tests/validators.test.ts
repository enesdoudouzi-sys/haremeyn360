import assert from "node:assert/strict";
import test from "node:test";

import {
  bookmarkSchema,
  courseQuerySchema,
  progressSchema,
} from "../lib/validators";

test("course query accepts a trimmed category", () => {
  assert.deepEqual(courseQuerySchema.parse({ category: "  TARİH  " }), {
    category: "TARİH",
  });
});

test("course query accepts an omitted category", () => {
  assert.deepEqual(courseQuerySchema.parse({}), {});
});

test("course query rejects empty and oversized categories", () => {
  assert.equal(courseQuerySchema.safeParse({ category: "   " }).success, false);
  assert.equal(
    courseQuerySchema.safeParse({ category: "x".repeat(41) }).success,
    false,
  );
});

test("progress requires a lesson id and boolean completion state", () => {
  assert.deepEqual(progressSchema.parse({ lessonId: "lesson-1", completed: true }), {
    lessonId: "lesson-1",
    completed: true,
  });
  assert.equal(
    progressSchema.safeParse({ lessonId: "", completed: true }).success,
    false,
  );
  assert.equal(
    progressSchema.safeParse({ lessonId: "lesson-1", completed: "true" }).success,
    false,
  );
});

test("bookmark only accepts supported item types", () => {
  assert.equal(
    bookmarkSchema.safeParse({ itemType: "LESSON", itemId: "lesson-1" }).success,
    true,
  );
  assert.equal(
    bookmarkSchema.safeParse({ itemType: "UNKNOWN", itemId: "item-1" }).success,
    false,
  );
  assert.equal(
    bookmarkSchema.safeParse({ itemType: "DUA", itemId: "" }).success,
    false,
  );
});
