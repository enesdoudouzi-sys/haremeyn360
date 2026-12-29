import assert from "node:assert/strict";
import test from "node:test";
import { loginSchema, registerSchema } from "../lib/validators";

test("registration normalizes email and accepts a strong password", () => {
  const result = registerSchema.safeParse({ email: "  TEST@example.com ", password: "a-very-strong-password", name: "Test User" });
  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.email, "test@example.com");
});

test("registration rejects short passwords and invalid email", () => {
  assert.equal(registerSchema.safeParse({ email: "invalid", password: "short-password" }).success, false);
  assert.equal(registerSchema.safeParse({ email: "test@example.com", password: "short" }).success, false);
});

test("login requires a valid email and a non-empty password", () => {
  assert.equal(loginSchema.safeParse({ email: "test@example.com", password: "secret" }).success, true);
  assert.equal(loginSchema.safeParse({ email: "test@example.com", password: "" }).success, false);
});

test("registration rejects passwords exceeding bcrypt's UTF-8 byte limit", () => {
  const result = registerSchema.safeParse({ email: "test@example.com", password: "ä".repeat(37) });
  assert.equal(result.success, false);
});

import { editorCourseCreateSchema, editorCourseUpdateSchema } from "../lib/validators";

test("editor course creation requires a safe slug and meaningful content", () => {
  const valid = { slug: "kaaba-history", title: "History of the Kaaba", category: "HISTORY", description: "An introductory course with a sufficiently detailed description." };
  assert.equal(editorCourseCreateSchema.safeParse(valid).success, true);
  assert.equal(editorCourseCreateSchema.safeParse({ ...valid, slug: "../unsafe" }).success, false);
});

test("only supported course fields can be changed and empty updates are rejected", () => {
  assert.equal(editorCourseUpdateSchema.safeParse({ title: "Updated title" }).success, true);
  assert.equal(editorCourseUpdateSchema.safeParse({}).success, false);
});
