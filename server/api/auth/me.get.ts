import jwt from "jsonwebtoken";
import { type JwtUser } from "../../../shared/types/JwtUser";
export default defineEventHandler(async (event) => {
    const token = getCookie(event, "token");
    if (!token) {
        throw createError({
            statusCode: 401,
            statusMessage: "Unauthorized",
        });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    return decoded as JwtUser;
});
