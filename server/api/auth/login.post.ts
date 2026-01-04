import { compare } from "bcrypt-ts";
import { eq } from "drizzle-orm";
import jwt from "jsonwebtoken";
import { usersTable } from "~~/server/db/schema";
export default defineEventHandler(async (event) => {
    const { password, email } = await readBody(event);
    if (!password || !email) {
        throw createError({
            statusCode: 400,
            statusMessage: "Bad Request",
        });
    }
    const db = useDrizzle();
    const users = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, email));
    const user = users[0];
    if (!user) {
        throw createError({
            statusCode: 404,
            statusMessage: "User does not exists",
        });
    }
    const isPasswordMatched = await compare(password, user.password);
    if (!isPasswordMatched) {
        throw createError({
            statusCode: 400,
            statusMessage: "Invalid credentials",
        });
    }
    const token = jwt.sign(
        {
            id: user.id,
            username: user.username,
            email: user.email,
        },
        process.env.JWT_SECRET!,
        {
            expiresIn: "24h",
        }
    );
    return {
        token,
        message: "Login successful",
    };
});
