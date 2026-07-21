import { Link, useLocation, useNavigate } from 'react-router-dom';

interface SideBarProps {
    user: any;
    onLogout: () => void;
    isLoggingOut: boolean;
    // collapsed: boolean;
}

function SideBar({ user, onLogout, isLoggingOut }: SideBarProps) {

    const location = useLocation();
    const navigate = useNavigate();

    const classCollapsed = `
        fixed bottom-0 left-0 right-0 z-10 flex items-center
        w-full h-[70px] bg-white border-t border-black`

    const classDefault = `
        fixed left-0 top-0 bottom-0 flex flex-col border-r border-black w-[150px]
        h-full bg-white p-2`

    return (
        <div className="
            fixed bottom-0 left-0 right-0 z-60 flex items-center w-full
            h-[70px] bg-white shadow-[0_-3px_5px_-1px_rgba(0,0,0,0.1)] py-2

            md:left-0 md:top-0 md:bottom-0
            md:w-[150px] md:h-full md:flex-col md:shadow-md
        ">
            <h2 className="text-md font-bold text-center text-gray-700">
                        🧗 RouteTracker
            </h2>
            <div 
                onClick={()=> navigate('/feed')}
                className='md:flex flex-col'
            >
                <div>Ic</div>
                <div>Feed</div>
            </div>
            <div 
                onClick={()=> navigate('/routes')}
                className='md:flex flex-col'
            >
                <div>Ic</div>
                <div>Routes</div>
            </div>
            <div 
                onClick={()=> navigate('/stats')}
                className='md:flex flex-col'
            >
                <div>Ic</div>
                <div>Stats</div>
            </div>
            <div 
                onClick={()=> navigate('/social')}
                className='md:flex flex-col'
            >
                <div>Ic</div>
                <div>Social</div>
            </div>
            <div 
                onClick={()=> navigate('/profile')}
                className='md:flex flex-col'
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