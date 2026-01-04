import { pgTable, serial, text } from "drizzle-orm/pg-core";

export const fruitsTable = pgTable("fruits", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
});

export const usersTable = pgTable("users", {
    id: serial("id").primaryKey(),
    username: text("username").notNull(),
    email: text("email").notNull(),
    password: text("password").notNull(),
});
