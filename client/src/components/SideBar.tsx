import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { 
    HomeIcon,
    ClipboardDocumentIcon,
    NumberedListIcon,
    ChartBarSquareIcon,
    UserGroupIcon,
    UserIcon,
    ArrowRightStartOnRectangleIcon,
} from '@heroicons/react/24/outline'

interface SideBarProps {
    user: any;
    onLogout: () => void;
    isLoggingOut: boolean;
    // collapsed: boolean;
}

function SideBar({ user, onLogout, isLoggingOut }: SideBarProps) {

    const location = useLocation();
    const navigate = useNavigate();
    const [selectedPage, setSelectedPage] = useState('Feed');

    const navItems = [
        { path: '/feed', label: 'Feed', icon: HomeIcon },
        { path: '/routes', label: 'Routes', icon: ClipboardDocumentIcon },
        { path: '/stats', label: 'Stats', icon: ChartBarSquareIcon },
        { path: '/profile', label: 'Social', icon: UserGroupIcon },
        { path: '/profile', label: 'Profile', icon: UserIcon },
    ]

    return (
        <div className="
            fixed bottom-0 left-0 right-0 z-60 flex items-center w-full
            h-[70px] bg-white shadow-[0_-3px_5px_-1px_rgba(0,0,0,0.1)] py-2

            md:left-0 md:top-0 md:bottom-0
            md:w-[150px] md:h-full md:flex-col md:shadow-md
        ">
            <h2 className="md:pr-1 text-[18px] font-bold text-center text-gray-700 md:mb-4 md:ml-0 ml-4">
                🧗RouteTracker
            </h2>

            <div 
                className='
                    flex md:flex-col flex-row items-center md:justify-center
                    w-full justify-between mr-9 ml-7 md:mr-0 md:ml-0
                '
            >
                {navItems.map(item => (
                    <div 
                        className={`
                            md:w-[124px] md:flex-row flex flex-col items-center justify-center
                            md:justify-start md:mb-2 cursor-pointer rounded-md hover:bg-gray-100
                            ${selectedPage === item.label ? 'bg-blue-100 text-blue-900' : ''}
                            md:px-2 py-1 transition-colors duration-200 ease active:bg-gray-200
                            min-w-[60px] w-[70px]
                        `}
                        onClick={()=> {
                            navigate(item.path)
                            setSelectedPage(item.label)
                        }}
                    >
                        <div className='w-5 h-5 md:mr-2'><item.icon className='' /></div>
                        <div className='w-auto'>{item.label}</div>
                    </div>
                ))}
                <div 
                    className='
                        md:w-[124px] md:flex-row flex flex-col items-center justify-center
                        md:justify-start md:mb-2 cursor-pointer rounded-md hover:bg-gray-100
                        md:px-2 py-1 transition-colors duration-200 ease active:bg-gray-200
                        min-w-[60px] w-[70px]
                    '
                    onClick={onLogout}
                >
                    <div className='w-5 h-5 md:mr-2'><ArrowRightStartOnRectangleIcon className='' /></div>
                    <button 
                        onClick={onLogout}
                        disabled={isLoggingOut}
                        className='cursor-pointer'
                    >
                        {isLoggingOut ? 'Logging out...' : 'Logout'}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default SideBar;