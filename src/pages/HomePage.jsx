import {Link} from 'react-router-dom';

export function HomePage() {
    return (
        <div>
            <h1>Home Page</h1>
            <p>Welcome to the React Router Demo. This page is public.</p>
            
            <div style={{marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px'}}>
                <Link to="/login"> Go to Login (Public route)</Link>
                <Link to="/dashboard"> Go to Dashboard (Protected route)</Link>
                <Link to="/users"> Go to Users List (Protected route)</Link>
                <Link to="/users/1"> View Alice's Profile (Protected route with param)</Link>
                <Link to="/some-non-existent-page"> Go to 404 Page (Non-existent route)</Link>
            </div>
        </div>
    )
}
