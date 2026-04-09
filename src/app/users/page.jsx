import Link from "next/link";
import { users } from "@/data/users";

export default function UsersPage() {
    return (
        <div>
            <h1>Users List</h1>
            <p>Select a user to view their profile (protected route):</p>
            <ul style={{listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px'}}>
                {users.map(user => (
                    <li key={user.id}>
                        <Link style={{textDecoration: 'none', color: 'var(--accent)', fontWeight: 'bold'}} href={`/users/${user.id}`}>{user.name}</Link>
                    </li>))}
            </ul>
        </div>
    );
}
