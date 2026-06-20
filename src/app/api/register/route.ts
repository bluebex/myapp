import { pool } from "@/lib/db";
import bcrypt from "bcrypt";

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json();

        const existingUser = await pool.query(
            "SELECT id FROM users WHERE email=$1",
            [email]
        );

        if (existingUser.rows.length > 0) {
            return Response.json(
                { error: "Email already registered" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await pool.query(
            "INSERT INTO users(name,email,password) VALUES($1,$2,$3)",
            [name, email, hashedPassword]
        );

        return Response.json({
            success: true,
            message: "User registered successfully"
        });
    } catch (error) {
        console.error(error);

        return Response.json(
            { error: "Registration failed" },
            { status: 500 }
        );
    }
}