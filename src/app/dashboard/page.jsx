"use client";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function DashboardPage() {
    const { logout } = useAuth();
    const router = useRouter();

    const handleLogout = () => {
        logout();
        router.replace('/');
    };

    return (
        <div>
            <h1>Dashboard</h1>
            <p style={{marginBottom: '20px'}}>Welcome to your dashboard! This is a protected route.</p>
            <button className="counter" onClick={handleLogout}>Logout</button>
        </div>
    );
}
