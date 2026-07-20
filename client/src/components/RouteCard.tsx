import { useState } from 'react';
import RouteInfoModal from './RouteInfoModal';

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
    created_at: string;
    updated_at: string;
}

interface RouteCardProps {
    route: Route;
    onDelete: (id: number) => void;
    onEdit: (id: number) => void;
    viewMode: 'list' | 'grid';
    index?: number;
}

function RouteCard({ route, onDelete, onEdit, viewMode, index }: RouteCardProps) {
    
    const [showInfoModal, setShowInfoModal] = useState(false);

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
            <>
                <div 
                    className='bg-white text-gray-800 hover:bg-blue-200 transition-colors cursor-pointer w-full border-b border-gray-200 flex items-center h-[30px] pr-2'
                    onClick={() => setShowInfoModal(true)}
                >
                    <div className='text-center font-semibold text-sm min-w-[35px] w-[35px] border-r border-gray-400'>{index}</div>
                    <div className='text-[14px] px-2 border-r border-gray-400 min-w-[100px] w-[100px]'>{formatDate(route.route_date)}</div>
                    <div className='text-[15px] px-2 border-r border-gray-400 truncate min-w-[120px] md:w-1/4 w-3/8'>{route.name}</div>
                    <div className='text-[15px] px-2 text-center font-semibold border-r border-gray-400 min-w-[55px] w-[55px]'>{route.grade}</div>
                    <div className='text-[15px] px-2 text-center border-r border-gray-400 min-w-[51px] w-[51px]'>{styleAbreviation[route.style]}</div>
                    <div className='text-[15px] px-2 border-r border-gray-400 truncate min-w-[45px] md:w-1/6 w-1/4'>{route.crag}</div>
                    <div className='text-[15px] px-2 md:border-r border-gray-400 truncate min-w-[45px] w-1/6 hidden md:block'>{route.crag}</div>
                    <div className='text-[15px] px-2 border-r border-gray-400 truncate min-w-[45px] w-1/6 hidden md:block'>{route.crag}</div>
                    <div className='text-[15px] px-2 lg:border-r border-gray-400 truncate min-w-[45px] w-1/6 hidden lg:block'>{route.belayer}</div>
                    <div className='text-[14px] px-2 min-w-[45px] w-1/5 hidden lg:block truncate'>{route.comment}</div>
                    <div className='text-[14px] px-2 min-w-[20px] w-[20px] block lg:hidden'>...</div>
                </div>
                <RouteInfoModal 
                    isOpen={showInfoModal}
                    route={route}
                    onClose={() => setShowInfoModal(false)}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            </>
        )      
    } else if (viewMode === 'grid') {
        return (
            <>
                <div 
                    className={`
                        bg-white rounded-xl shadow-sm 
                        hover:shadow-xl 
                        transition-all duration-300 ease-in-out
                        overflow-hidden border border-gray-200
                        cursor-pointer hover:border-blue-300
                        hover:scale-[1.02]
                        hover:-translate-y-1
                        flex flex-col
                    `}
                    onClick={() => setShowInfoModal(true)}
                >
                    <div className="p-5 flex-1">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex-1 min-w-0">
                                <h3 className="text-lg font-semibold text-gray-900 truncate">
                                    {route.name}
                                </h3>
                            </div>
                            <span className="flex-shrink-0 ml-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-bold">
                                {route.grade}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getTypeColor(route.route_type)}`}>
                                {route.route_type}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStyleColor(route.style)}`}>
                                {route.style.replace('_', ' ')}
                            </span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                route.visibility === 'public' 
                                    ? 'bg-green-100 text-green-800' 
                                    : route.visibility === 'shared'
                                    ? 'bg-blue-100 text-blue-800'
                                    : 'bg-gray-100 text-gray-800'
                            }`}>
                                {route.visibility}
                            </span>
                        </div>

                        <div className="space-y-1.5 text-sm text-gray-600">
                            {route.route_date && (
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">📅</span>
                                    <span>{formatDate(route.route_date)}</span>
                                </div>
                            )}
                            {route.crag && (
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">📍</span>
                                    <span className="truncate">{route.crag}</span>
                                    {route.country && (
                                        <span className="text-gray-400">• {route.country}</span>
                                    )}
                                </div>
                            )}
                            {route.height && (
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">📏</span>
                                    <span>{route.height}m</span>
                                </div>
                            )}
                            {route.belayer && (
                                <div className="flex items-center gap-2">
                                    <span className="text-gray-400">🧗</span>
                                    <span className="truncate">{route.belayer}</span>
                                </div>
                            )}
                        </div>

                        {route.comment && (
                            <div className="mt-3 pt-3 border-t border-gray-100">
                                <p className="text-sm text-gray-500 line-clamp-2 italic">
                                    "{route.comment}"
                                </p>
                            </div>
                        )}
                    </div>

                    <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-2">
                        <button
                            onClick={(e) => { e.stopPropagation(); onEdit(route.id); }}
                            className="px-3 py-1.5 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                            Edit
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDelete(route.id); }}
                            className="px-3 py-1.5 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                        >
                            Delete
                        </button>
                    </div>
                </div>

                <RouteInfoModal
                    isOpen={showInfoModal}
                    route={route}
                    onClose={() => setShowInfoModal(false)}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            </>
        );
    }
}

export default RouteCard;