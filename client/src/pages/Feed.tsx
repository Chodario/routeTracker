import { useNavigate } from "react-router-dom"
import { logoutUser } from "../services/authApi";
import { useEffect, useState } from "react";
import TopBar from '../components/SideBar';


function Feed() {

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
            <div>Feed</div>
            
        </div>
    )
}

export default Feed;