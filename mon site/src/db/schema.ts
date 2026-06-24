import { pgTable, serial, text, boolean, timestamp, integer } from "drizzle-orm/pg-core";

export const userProgress = pgTable("user_progress", {
  id: serial("id").primaryKey(),
  lessonId: text("lesson_id").notNull().unique(),
  completed: boolean("completed").notNull().default(false),
  notes: text("notes").default(""),
  bookmarked: boolean("bookmarked").notNull().default(false),
  quizScore: integer("quiz_score"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});
