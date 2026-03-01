import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const loggedUser = localStorage.getItem('user');
        if (!loggedUser) {
            alert("Please login first!");
            navigate('/login');
        } else {
            setUser(JSON.parse(loggedUser));
        }
    }, [navigate]);

    return (
        <div style={{ padding: '20px' }}>
            <h2>User Dashboard</h2>
            {user && (
                <div>
                    <p>Welcome back, <strong>{user.first_name} {user.last_name}</strong>!</p>
                    <button onClick={() => { localStorage.removeItem('user'); navigate('/login'); }}>Logout</button>
                </div>
            )}
        </div>
    );
}

export default Dashboard;