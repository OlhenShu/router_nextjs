import {useParams, useNavigate} from "react-router-dom";
import {users} from "../data/users";

export function UserPage() {
    const {id} = useParams();
    const navigate = useNavigate();

    const user = users.find(u => String(u.id) === id);

    if(!user) return (
        <div>
            <p>User not found</p>
            <button className="counter" onClick={() => navigate('/users')}>Back to Users List</button>
        </div>
    );
    return (
        <div>
            <h1>User Profile</h1>
            <p><strong>ID:</strong> {id}</p>
            <p style={{marginBottom: '20px'}}><strong>Name:</strong> {user.name}</p>
            <button className="counter" onClick={() => navigate('/users')}>Back to Users List</button>
        </div>
    );
}
