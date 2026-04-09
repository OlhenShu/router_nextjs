"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Suspense } from "react";

function LoginContent() {
    const { login } = useAuth();
    const router = useRouter();
    const searchParams = useSearchParams();

    // The route the user was trying to access, or the dashboard by default
    const from = searchParams.get("from") || "/dashboard";

    const handleLogin = () => {
        login();
        // Next.js uses router.replace or router.push
        router.replace(from);
    };

    return (
        <div>
            <h1>Login Page</h1>
            <p>You need to log in to access {from !== "/dashboard" ? `"${from}"` : "the dashboard"}.</p>
            <button className="counter" style={{marginTop: '10px'}} onClick={handleLogin}>Login</button>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div>Loading login...</div>}>
            <LoginContent />
        </Suspense>
    );
}
