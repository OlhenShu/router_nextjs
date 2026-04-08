import {useAuth} from "./AuthContext";
import {Navigate, Outlet, useLocation} from "react-router-dom";

export function PrivateRoute() {
    const {isAuthenticated} = useAuth()
    const location = useLocation();

    if (!isAuthenticated) {
        // Redirect to /login, but save the current location we were trying to access.
        // This allows us to redirect back after a successful login.
        return <Navigate to="/login" state={{ from: location }} replace />
    }
    return <Outlet />
}
