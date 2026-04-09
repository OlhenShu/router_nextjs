"use client";
import { use } from "react";
import { useRouter } from "next/navigation";
import { users } from "@/data/users";

export default function UserPage({ params }) {
    const { id } = use(params);
    const router = useRouter();

    const user = users.find(u => String(u.id) === id);

    if (!user) return (
        <div>
            <p>User not found</p>
            <button className="counter" onClick={() => router.push('/users')}>Back to Users List</button>
        </div>
    );

    return (
        <div>
            <h1>User Profile</h1>
            <p><strong>ID:</strong> {id}</p>
            <p style={{marginBottom: '20px'}}><strong>Name:</strong> {user.name}</p>
            <button className="counter" onClick={() => router.push('/users')}>Back to Users List</button>
        </div>
    );
}
