import { Link, useLocation, useNavigate } from 'react-router-dom';

interface SideBarProps {
    user: any;
    onLogout: () => void;
    isLoggingOut: boolean;
    collapsed: boolean;
    onToggleCollapse: () => void;
}

function SideBar({ user, onLogout, isLoggingOut, collapsed, onToggleCollapse }: SideBarProps) {

    const location = useLocation();

    return (
        <div className={`sticky top-0 flex flex-col border-r border-black w-[100px] h-screen bg-white-600`}>
            <div>SideBar</div>
            <Link to='/feed'>Feed</Link>
            <Link to='/routes'>Routes</Link>
            <Link to='/stats'>Stats</Link>
            <Link to='/social'>Social</Link>
            <Link to='/profile'>Profile</Link>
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