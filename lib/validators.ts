import { z } from "zod";

export const courseQuerySchema = z.object({ category: z.string().trim().min(1).max(40).optional() });
export const progressSchema = z.object({ lessonId: z.string().min(1), completed: z.boolean() });
export const bookmarkSchema = z.object({ itemType: z.enum(["LESSON", "COURSE", "DUA", "HISTORY"]), itemId: z.string().min(1) });

export const registerSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(12).max(72).refine((value) => new TextEncoder().encode(value).length <= 72),
  name: z.string().trim().min(2).max(80).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(254).transform((value) => value.toLowerCase()),
  password: z.string().min(1).max(72).refine((value) => new TextEncoder().encode(value).length <= 72),
});

export const roleUpdateSchema = z.object({
  userId: z.string().min(1),
  role: z.enum(["USER", "EDITOR", "ADMIN"]),
});
