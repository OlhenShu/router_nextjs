import {AuthProvider} from "./AuthContext.jsx";
import {Route, Routes, Link} from "react-router-dom";
import {HomePage} from "./pages/HomePage.jsx";
import {PrivateRoute} from "./PrivateRoute.jsx";
import {DashboardPage} from "./pages/DashboardPage.jsx";
import {UsersPage} from "./pages/UsersPage.jsx";
import {UserPage} from "./pages/UserPage.jsx";
import {LoginPage} from "./pages/LoginPage.jsx";
import {NotFoundPage} from "./pages/NotFoundPage.jsx";

export default function App() {
    return (
        <AuthProvider>
            <div id="app-root">
                <nav style={{borderBottom: '1px solid var(--border)', padding: '10px', display: 'flex', gap: '20px', justifyContent: 'center'}}>
                    <Link to="/">Home</Link>
                    <Link to="/dashboard">Dashboard</Link>
                    <Link to="/users">Users</Link>
                </nav>
                <main id="center">
                    <Routes>
                        <Route path="/" element={<HomePage/>}/>
                        <Route path="/login" element={<LoginPage/>}/>

                        <Route element={<PrivateRoute/>}>
                            <Route path="/dashboard" element={<DashboardPage/>}/>
                            <Route path="/users" element={<UsersPage/>}/>
                            <Route path="/users/:id" element={<UserPage/>}/>
                        </Route>

                        {/* Catch-all route for unknown paths */}
                        <Route path="*" element={<NotFoundPage/>}/>
                    </Routes>
                </main>
                <footer id="spacer"></footer>
            </div>
        </AuthProvider>)
}
