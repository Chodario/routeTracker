import { useState, useEffect, memo } from 'react';
import RouteInfoModal from './RouteInfoModal';
import EditRouteModal from './EditRouteModal';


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
    onEdit: (id: number, data: any) => Promise<{ route: Route }>;
    viewMode: 'list' | 'grid';
    index?: number;
    isBulkMode?: boolean;
    isSelected?: boolean;
    onToggleSelect?: (id: number) => void;
}

const RouteCard = memo(function RouteCard({
    route,
    onDelete,
    onEdit,
    viewMode,
    index,
    isBulkMode = false,
    isSelected = false,
    onToggleSelect,
}: RouteCardProps) {
    
    if (route.name === 'Hrenovka') {
        console.log(route);
    }
    if (route.name === 'Grom') {
        console.log(route);
    }

    const [showInfoModal, setShowInfoModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentRoute, setCurrentRoute] = useState(route);

    useEffect(() => {
        setCurrentRoute(route);
    }, [route]);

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
            redpoint: 'bg-red-100 text-red-800',
        };
        return colors[style] || 'bg-gray-100 text-gray-800';
    };

    const styleAbreviation = {
        redpoint: 'RP',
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

    const handleEditClick = (e: React.MouseEvent) => {

        e.stopPropagation();
        setShowEditModal(true);
    };

    const handleSaveEdit = async (id: number, data: any) => {

        setIsEditing(true);
        try {

            const result = await onEdit(id, data);
            setCurrentRoute(prev => ({ ...prev, ...result.route }));
            setShowEditModal(false);

        } catch (error) {

            console.error('Failed to update route:', error);
            alert('Failed to update route. Please try again.');
        } finally {
            setIsEditing(false);
        }
    };

    const handleInfoModalClose = () => {

        setShowInfoModal(false);
        if (showEditModal) {
            setShowEditModal(false);
        }
    };

    if (viewMode === 'list') {
        return (
            <>
                <div 
                    className='bg-white text-gray-800 hover:bg-blue-50 transition-colors duration-200 cursor-pointer w-full border-b border-gray-200 flex items-center h-[30px] pr-2'
                    onClick={() => setShowInfoModal(true)}
                >
                    {isBulkMode && (
                        <div 
                            className="flex items-center justify-center min-w-[35px] w-[35px] border-r border-gray-200 h-full"
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleSelect(route.id);
                            }}
                        >
                            <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => {}}
                                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                            />
                        </div>
                    )}
                    {!isBulkMode && (
                        <div className='text-center flex justify-center items-center font-semibold h-full text-sm min-w-[35px] w-[35px] border-r border-gray-200'>{index}</div>
                    )}
                    <div className='text-[14px] px-2 flex items-center border-r h-full border-gray-200 min-w-[100px] w-[100px]'>{formatDate(route.route_date)}</div>
                    <div className='text-[14px] px-2 flex items-center border-r h-full font-semibold border-gray-200 min-w-[120px] md:w-1/4 w-3/8'>
                        <div className='truncate'>{route.name}</div>
                    </div>
                    <div className='text-[15px] px-2 flex items-center justify-center h-full font-[Arial,sans-serif] font-semibold text-gray-700 border-r border-gray-200 min-w-[55px] w-[55px]'>{route.grade}</div>
                    <div className='text-[15px] px-2 flex items-center justify-center h-full border-r border-gray-200 min-w-[51px] w-[51px]'>{styleAbreviation[route.style]}</div>
                    <div className='text-[14px] px-2 flex items-center border-r h-full border-gray-200 min-w-[45px] md:w-1/6 w-1/4'>
                        <div className='truncate'>{route.crag}</div>
                    </div>
                    <div className='text-[14px] px-2 items-center md:border-r h-full border-gray-200 min-w-[45px] w-1/6 hidden md:flex'>
                        <div className='truncate'>{route.city}</div>
                    </div>
                    <div className='text-[14px] px-2 border-r h-full items-center border-gray-200 min-w-[45px] w-1/6 hidden md:flex'>
                        <div className='truncate'>{route.country}</div>
                    </div>
                    <div className='text-[14px] px-2 lg:border-r h-full items-center border-gray-200 min-w-[45px] w-1/6 hidden lg:flex'>
                        <div className='truncate'>{route.belayer}</div>
                    </div>
                    <div className='text-[14px] px-2 min-w-[45px] h-full items-center w-1/5 hidden lg:flex'>
                        <div className='truncate'>{route.comment}</div>
                    </div>
                    <div className='text-[14px] px-2 min-w-[20px] h-full w-[20px] block lg:hidden'>...</div>
                </div>
                <RouteInfoModal
                    isOpen={showInfoModal}
                    route={currentRoute}
                    onClose={() => setShowInfoModal(false)}
                    onEdit={() => setShowEditModal(true)}
                    onDelete={onDelete}
                />
                <EditRouteModal
                    isOpen={showEditModal}
                    route={route}
                    onClose={() => setShowEditModal(false)}
                    onSave={handleSaveEdit}
                    isLoading={isEditing}
                />
            </>
        )      
    } else if (viewMode === 'grid') {
        return (
            <>
                <div 
                    className={`
                        bg-white rounded-xl shadow-[0_0px_8px_rgba(0,0,0,0.08)]
                        hover:shadow-[0_0px_8px_6px_rgba(0,0,0,0.08)]
                        transition-shadow duration-200 ease-in-out
                        overflow-hidden border border-gray-300
                        cursor-pointer flex flex-col
                    `}
                    onClick={() => setShowInfoModal(true)}
                >                  
                    <div className="p-5 flex-1 max-w-[237px]">
                        <div className="flex justify-between items-center mb-3">
                            {isBulkMode && (
                                <div 
                                    className="mr-2 mt-1"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onToggleSelect(route.id);
                                    }}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => {}}
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500 cursor-pointer"
                                    />
                                </div>
                            )}
                            {!isBulkMode && (
                                <div className='text-[18px] font-semibold mr-1 text-gray-800'>{index}.</div>
                            )}
                            <div className="flex-1 min-w-0">
                                <h3 className="text-lg font-semibold text-gray-800 truncate">
                                    {route.name}
                                </h3>
                            </div>
                            <span className="flex-shrink-0 ml-2 px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm font-bold">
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

                    <div className="px-5 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-2">
                        <button
                            onClick={handleEditClick}
                            className="px-3 py-1.5 text-sm cursor-pointer text-blue-600 hover:text-blue-800 hover:bg-blue-100 rounded-lg transition-colors duration-200"
                        >
                            Edit
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); onDelete(route.id); }}
                            className="px-3 py-1.5 text-sm cursor-pointer text-red-600 hover:text-red-800 hover:bg-red-100 rounded-lg transition-colors duration-200"
                        >
                            Delete
                        </button>
                    </div>
                </div>

                <RouteInfoModal
                    isOpen={showInfoModal}
                    route={currentRoute}
                    onClose={() => setShowInfoModal(false)}
                    onEdit={() => setShowEditModal(true)}
                    onDelete={onDelete}
                />
                <EditRouteModal
                    isOpen={showEditModal}
                    route={route}
                    onClose={() => setShowEditModal(false)}
                    onSave={handleSaveEdit}
                    isLoading={isEditing}
                />
            </>
        );
    }
})

export default RouteCard;