import { fruitsTable } from "../db/schema";
import { useDrizzle } from "../utils/db";

const db = useDrizzle();
export default defineEventHandler(async (event) => {
    const fruits = await db.select().from(fruitsTable);
    return { data: fruits };
});
