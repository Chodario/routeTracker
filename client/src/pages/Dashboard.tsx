import { useNavigate } from "react-router-dom"
import { logoutUser } from "../services/authApi";
import { useEffect, useState } from "react";


function Dashboard() {

    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = localStorage.getItem('user');
        
        if (!token) {
            navigate('/login');
            return;
        }

        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, [navigate]);

    const handleLogout = async () => {
        setIsLoggingOut(true);
        
        try {

            await logoutUser();           
            navigate('/login');

        } catch (error) {

            console.error('Logout error:', error);
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            navigate('/login');

        } finally {
            setIsLoggingOut(false);
        }
    }


    return (
        <div>
            <div>Dashboard</div>
            {user && (
                <p>Welcome, <strong>{user.username}</strong>! (ID: {user.id})</p>
            )}
            <button 
                    onClick={handleLogout}
                    disabled={isLoggingOut}
            >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
        </div>
    )
}

export default Dashboard;