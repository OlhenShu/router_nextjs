import {useNavigate} from "react-router-dom";
import {useAuth} from "../AuthContext.jsx";

export function DashboardPage(){
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        // Use replace: true to prevent going back to protected dashboard after logout
        navigate('/', { replace: true });
    }
    return(
        <div>
            <h1>Dashboard</h1>
            <p style={{marginBottom: '20px'}}>Welcome to your dashboard! This is a protected route.</p>
            <button className="counter" onClick={handleLogout}>Logout</button>
        </div>
    )
}

