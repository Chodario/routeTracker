import { useEffect, useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import SideBar from '../components/SideBar';
import { logoutUser } from '../services/authApi';
import { useWindowWidth } from '../hooks/useWindowWidth';


function Layout() {

    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const windowWidth = useWindowWidth();
    const isMobile = windowWidth < 768;

    const [collapsed, setCollapsed] = useState(isMobile);

    useEffect(() => {
        setCollapsed(isMobile);
    }, [isMobile]);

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
    };

    return (
        <div className="flex h-full w-full">
            <SideBar 
                user={user} 
                onLogout={handleLogout}
                isLoggingOut={isLoggingOut}
                collapsed={collapsed}
            />
            <main className="flex-1 min-w-0 md:ml-[150px]">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;