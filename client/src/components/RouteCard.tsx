import { useState } from 'react';

interface Route {
    id: number;
    name: string;
    grade: string;
    route_type: string;
    style: string;
    route_date: string | null;
    height: number | null;
    crag: string | null;
    city: string | null;
    country: string | null;
    belayer: string | null;
    comment: string | null;
    visibility: string;
}

interface RouteCardProps {
    route: Route;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
    viewMode: 'list' | 'grid';
    index: number;
}

function RouteCard({ route, onDelete, onEdit, viewMode, index }: RouteCardProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    const getTypeColor = (type: string) => {
        const colors: Record<string, string> = {
            sport: 'bg-blue-100 text-blue-800',
            boulder: 'bg-red-100 text-red-800',
            trad: 'bg-green-100 text-green-800',
            toprope: 'bg-yellow-100 text-yellow-800',
        };
        return colors[type] || 'bg-gray-100 text-gray-800';
    };

    const getStyleColor = (style: string) => {
        const colors: Record<string, string> = {
            onsight: 'bg-gray-200 text-black',
            flash: 'bg-orange-100 text-orange-800',
            red_point: 'bg-red-100 text-red-800',
        };
        return colors[style] || 'bg-gray-100 text-gray-800';
    };

    const styleAbreviation = {
        red_point: 'RP',
        flash: 'F',
        onsight: 'OS',
    }

    const formatDate = (dateString: string | null) => {
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    if (viewMode === 'list') {
        return (
            <div className='bg-white text-gray-800 w-full border-b border-gray-200 flex items-center h-[30px] pr-2'>
                <div className='text-center font-semibold text-sm min-w-[35px] w-[35px] border-r border-gray-400'>{index}</div>
                <div className='text-[14px] px-2 border-r border-gray-400 min-w-[100px] w-[100px]'>{formatDate(route.route_date)}</div>
                <div className='text-[15px] px-2 border-r border-gray-400 truncate min-w-[120px] md:w-1/4 w-3/8'>{route.name}</div>
                <div className='text-[15px] px-2 text-center font-semibold border-r border-gray-400 min-w-[55px] w-[55px]'>{route.grade}</div>
                <div className='text-[15px] px-2 text-center border-r border-gray-400 min-w-[51px] w-[51px]'>{styleAbreviation[route.style]}</div>
                <div className='text-[15px] px-2 md:border-r border-gray-400 truncate min-w-[45px] md:w-1/6 w-1/4'>{route.crag}</div>
                <div className='text-[15px] px-2 md:border-r border-gray-400 truncate min-w-[45px] w-1/6 hidden md:block'>{route.crag}</div>
                <div className='text-[15px] px-2 lg:border-r border-gray-400 truncate min-w-[45px] w-1/6 hidden md:block'>{route.crag}</div>
                <div className='text-[15px] px-2 lg:border-r border-gray-400 truncate min-w-[45px] w-1/6 hidden lg:block'>{route.belayer}</div>
                <div className='text-[14px] px-2 min-w-[45px] w-1/5 hidden lg:block truncate'>{route.comment}</div>
            </div>
            // 1652
            // 445
        )      
    } else if (viewMode === 'grid') {
        return (
            <div>
    
            </div>
        );
    }
}

export default RouteCard;