"use client";

import { useEffect } from "react";

export default function DashboardPage() {
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) {
            window.location.href = "/login";
        }
    }, []);

    return (
        <div>
            <h1>Dashboard</h1>
            <p>User logged in successfully.</p>
        </div>
    );
}