import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        // Simple validation
        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            );
        }

        // Mock Authentication Logic
        // In a real app, you would check against a database
        if (email === "user@example.com" && password === "password123") {
            // Create a mock session
            const cookieStore = await cookies();
            cookieStore.set("session", "mock-session-token", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 24 * 7, // 1 week
                path: "/",
            });

            return NextResponse.json({ success: true, user: { email, name: "Demo User" } });
        } else {
            return NextResponse.json(
                { error: "Invalid email or password" },
                { status: 401 }
            );
        }
    } catch (error) {
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
