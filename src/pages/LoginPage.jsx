import {useNavigate, useLocation} from "react-router-dom";
import {useAuth} from "../AuthContext.jsx";

export function LoginPage() {

    const {login} = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    // The route the user was trying to access, or the dashboard by default
    const from = location.state?.from?.pathname || "/dashboard";

    const handleLogin=() => {
        login();
        // Use { replace: true } to prevent the user from going back to the login page after they've logged in.
        navigate(from, { replace: true });
    }
    return(
        <div>
            <h1>Login Page</h1>
            <p>You need to log in to access {from !== "/dashboard" ? `"${from}"` : "the dashboard"}.</p>
            <button className="counter" style={{marginTop: '10px'}} onClick={handleLogin}>Login</button>
        </div>
    )
}
