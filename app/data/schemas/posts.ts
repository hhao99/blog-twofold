import { sqliteTable,int,text } from "drizzle-orm/sqlite-core";

export const postsTable = sqliteTable("posts", {
    id: int("id").primaryKey({autoIncrement: true}),
    title: text("title").notNull(),
    content: text("content").notNull(),
    description: text("description"),
    createdAt: int("created_at").notNull(),
    updatedAt: int("updated_at").notNull(),
});

export type Post = typeof postsTable.$inferSelect;