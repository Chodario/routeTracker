import { Link, useLocation, useNavigate } from 'react-router-dom';

interface SideBarProps {
    user: any;
    onLogout: () => void;
    isLoggingOut: boolean;
    collapsed: boolean;
}

function SideBar({ user, onLogout, isLoggingOut, collapsed }: SideBarProps) {

    const location = useLocation();
    const navigate = useNavigate();

    const classCollapsed = `
        fixed bottom-0 left-0 right-0 z-10 flex items-center
        w-full h-[70px] bg-white border-t border-black`

    const classDefault = `
        sticky top-0 flex flex-col border-r border-black w-[150px]
        h-full bg-white p-2`

    return (
        <div className={collapsed ? classCollapsed : classDefault}>
            <h2 className="text-md font-bold text-center text-gray-700">
                        🧗 RouteTracker
            </h2>
            <div 
                onClick={()=> navigate('/feed')}
                className={`flex ${collapsed ? 'flex-col' : ''}`}
            >
                <div>Ic</div>
                <div>Feed</div>
            </div>
            <div 
                onClick={()=> navigate('/routes')}
                className={`flex ${collapsed ? 'flex-col' : ''}`}
            >
                <div>Ic</div>
                <div>Routes</div>
            </div>
            <div 
                onClick={()=> navigate('/stats')}
                className={`flex ${collapsed ? 'flex-col' : ''}`}
            >
                <div>Ic</div>
                <div>Stats</div>
            </div>
            <div 
                onClick={()=> navigate('/social')}
                className={`flex ${collapsed ? 'flex-col' : ''}`}
            >
                <div>Ic</div>
                <div>Social</div>
            </div>
            <div 
                onClick={()=> navigate('/profile')}
                className={`flex ${collapsed ? 'flex-col' : ''}`}
            >
                <div>Ic</div>
                <div>Profile</div>
            </div>
            <button 
                    onClick={onLogout}
                    disabled={isLoggingOut}
            >
                {isLoggingOut ? 'Logging out...' : 'Logout'}
            </button>
        </div>
    )
}

export default SideBar;