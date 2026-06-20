import { pool } from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
    const { email, password } = await req.json();

    const result = await pool.query(
        "SELECT * FROM users WHERE email=$1",
        [email]
    );

    if (result.rows.length === 0) {
        return Response.json(
            { error: "User not found" },
            { status: 401 }
        );
    }

    const user = result.rows[0];

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
        return Response.json(
            { error: "Invalid password" },
            { status: 401 }
        );
    }

    const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET!,
        { expiresIn: "7d" }
    );

    return Response.json({ token });
}