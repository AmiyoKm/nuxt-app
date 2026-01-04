import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "../db/schema";

const db = drizzle(process.env.DATABASE_URL!, {
    schema,
});
export default db;

export function useDrizzle() {
    return db;
}
export type Fruit = typeof schema.fruitsTable.$inferSelect;
