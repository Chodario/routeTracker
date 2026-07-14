import { useEffect, useState } from 'react';
import { useNavigate, Outlet } from 'react-router-dom';
import SideBar from '../components/SideBar';
import { logoutUser } from '../services/authApi';

function Layout() {

    const navigate = useNavigate();
    const [user, setUser] = useState<any>(null);
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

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
        <div className="flex min-h-screen bg-gray-50">
            <SideBar 
                user={user} 
                onLogout={handleLogout}
                isLoggingOut={isLoggingOut}
                collapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            />
            <main className="page-content">
                <Outlet />
            </main>
        </div>
    );
}

export default Layout;