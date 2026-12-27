import { z } from "zod";

export const courseQuerySchema = z.object({ category: z.string().trim().min(1).max(40).optional() });
export const progressSchema = z.object({ lessonId: z.string().min(1), completed: z.boolean() });
export const bookmarkSchema = z.object({ itemType: z.enum(["LESSON", "COURSE", "DUA", "HISTORY"]), itemId: z.string().min(1) });
