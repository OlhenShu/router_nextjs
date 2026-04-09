"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedLayout({ children }) {
    const { isAuthenticated, isInitialized } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        if (isInitialized && !isAuthenticated) {
            // Зберігаємо шлях у URL параметрі або кукісах для перенаправлення після логіну
            const searchParams = new URLSearchParams();
            searchParams.set("from", pathname);
            router.replace(`/login?${searchParams.toString()}`);
        }
    }, [isAuthenticated, isInitialized, pathname, router]);

    if (!isInitialized) {
        return <div style={{display: 'flex', justifyContent: 'center', marginTop: '50px'}}>Loading...</div>;
    }

    if (!isAuthenticated) {
        return null;
    }

    return <>{children}</>;
}
