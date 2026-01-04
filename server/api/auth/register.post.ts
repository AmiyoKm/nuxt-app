import { hash } from "bcrypt-ts";
import { eq } from "drizzle-orm";
import { usersTable } from "~~/server/db/schema";

export default defineEventHandler(async (event) => {
    const { username, password, email } = await readBody(event);
    if (!username || !password || !email) {
        throw createError({
            statusCode: 400,
            statusMessage: "Bad Request",
        });
    }
    const hashedPassword = await hash(password, 10);
    const db = useDrizzle();
    const userExists = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, email));
    if (userExists.length > 0) {
        throw createError({
            statusCode: 400,
            statusMessage: "User already exists",
        });
    }
    const users = await db
        .insert(usersTable)
        .values({
            username,
            email,
            password: hashedPassword,
        })
        .returning();
    const user = users[0];
    return {
        data: {
            id: user.id,
            username: user.username,
            email: user.email,
        },
        message: "User registered successfully",
    };
});
