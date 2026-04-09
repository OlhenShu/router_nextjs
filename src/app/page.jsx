import Link from 'next/link';

export default function HomePage() {
    return (
        <div>
            <h1>Home Page</h1>
            <p>Welcome to the Next.js Router Demo. This page is public.</p>
            
            <div style={{marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px'}}>
                <Link href="/login"> Go to Login (Public route)</Link>
                <Link href="/dashboard"> Go to Dashboard (Protected route)</Link>
                <Link href="/users"> Go to Users List (Protected route)</Link>
                <Link href="/users/1"> View Alice's Profile (Protected route with param)</Link>
                <Link href="/some-non-existent-page"> Go to 404 Page (Non-existent route)</Link>
            </div>
        </div>
    )
}
