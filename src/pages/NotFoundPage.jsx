import {Link} from "react-router-dom";

export function NotFoundPage() {
    return (
        <div style={{textAlign: 'center', marginTop: '50px'}}>
            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist.</p>
            <Link to="/" style={{display: 'inline-block', marginTop: '20px'}}>Go back to Home</Link>
        </div>
    );
}
