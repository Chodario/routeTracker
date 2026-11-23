import { useEffect } from 'react';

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

interface RouteInfoModalProps {
    isOpen: boolean;
    route: Route | null;
    onClose: () => void;
    onEdit?: (id: number) => void;
    onDelete?: (id: number) => void;
}

function RouteInfoModal({ isOpen, route, onClose, onEdit, onDelete }: RouteInfoModalProps) {
    
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    };

    if (!isOpen || !route) return null;

    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'Unknown';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getTypeLabel = (type: string) => {
        return type.charAt(0).toUpperCase() + type.slice(1);
    };

    const getStyleLabel = (style: string) => {
        return style.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
    };

    const getVisibilityColor = (visibility: string) => {
        switch (visibility) {
            case 'public': return 'text-green-600 bg-green-50';
            case 'shared': return 'text-blue-600 bg-blue-50';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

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

    return (
        <div 
            className='fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm'
            onClick={handleBackdropClick}
        >
            <div 
                className="md:ml-[150px] md:mb-0 mb-[70px] bg-white rounded-xl shadow-2xl md:max-w-2xl max-w-[80vw] w-full max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 rounded-t-xl">
                    <div className="flex items-center gap-3 min-w-0 max-w-[500px]">
                        <h2 className="text-2xl font-bold text-gray-800 [overflow-wrap:anywhere]">
                            {route.name}
                        </h2>
                        <span className={`px-2.5 py-1 pb-1.5 mt-[4px] mr-1 rounded-full text-xs font-medium ${getTypeColor(route.route_type)}`}>
                            {getTypeLabel(route.route_type)}
                        </span>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-1.5 text-gray-400 cursor-pointer hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="h-[60px] px-4 flex flex-col items-center justify-center bg-white rounded-lg">
                            <span className="text-sm text-gray-500 h-[20px]">Grade</span>
                            <p className="flex items-center justify-center text-[22px] max-h-[32px] mt-1 font-bold text-gray-800">{route.grade}</p>
                        </div>
                        <div className="h-[60px] px-4 flex flex-col items-center justify-center bg-white rounded-lg">
                            <span className="text-sm text-gray-500 h-[20px]">Style</span>
                            <p className={`text-[18px] h-[32px] px-3 py-0.5 mt-1 rounded-full font-semibold ${getStyleColor(route.style)}`}>
                                {getStyleLabel(route.style)}
                            </p>
                        </div>
                        {route.height && (
                            <div className="h-[60px] px-4 flex flex-col items-center justify-center bg-white rounded-lg">
                                <span className="text-sm text-gray-500 h-[20px]">Height</span>
                                <p className="text-xl h-[32px] mt-1 font-semibold text-gray-800">{route.height}m</p>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-500">Date Climbed</span>
                            <p className="font-medium text-gray-900">{formatDate(route.route_date)}</p>
                        </div>

                        {route.crag && (
                            <div className="p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-500">Crag</span>
                                <p className="font-medium text-gray-900">{route.crag}</p>
                            </div>
                        )}

                        {route.city && (
                            <div className="p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-500">City</span>
                                <p className="font-medium text-gray-900">{route.city}</p>
                            </div>
                        )}

                        {route.country && (
                            <div className="p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-500">Country</span>
                                <p className="font-medium text-gray-900">{route.country}</p>
                            </div>
                        )}

                        {route.belayer && (
                            <div className="p-3 bg-gray-50 rounded-lg">
                                <span className="text-sm text-gray-500">Belayer</span>
                                <p className="font-medium text-gray-900">{route.belayer}</p>
                            </div>
                        )}

                        <div className="p-3 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-500">Visibility</span>
                            <p className={`font-medium ${getVisibilityColor(route.visibility)}`}>
                                {route.visibility.charAt(0).toUpperCase() + route.visibility.slice(1)}
                            </p>
                        </div>
                    </div>

                    {route.comment && (
                        <div className="p-4 bg-gray-50 rounded-lg">
                            <span className="text-sm text-gray-500">Comment</span>
                            <p className="text-gray-800 mt-1 whitespace-pre-wrap">{route.comment}</p>
                        </div>
                    )}

                    <div className="pt-4 border-t border-gray-100">
                        <div className="flex flex-wrap gap-4 text-xs text-gray-400">
                            <span>Created: {formatDateTime(route.created_at)}</span>
                            <span>Updated: {formatDateTime(route.updated_at)}</span>
                            <span>ID: #{route.id}</span>
                        </div>
                    </div>
                </div>

                <div className="sticky bottom-0 flex items-center justify-end gap-3 px-6 py-4 bg-white border-t border-gray-200 rounded-b-xl">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 cursor-pointer font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 active:bg-gray-300 transition-colors"
                    >
                        Close
                    </button>
                    {onEdit && (
                        <button
                            onClick={() => onEdit(route.id)}
                            className="px-4 py-2 cursor-pointer font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 active:bg-blue-700 transition-colors"
                        >
                            Edit Route
                        </button>
                    )}
                    {onDelete && (
                        <button
                            onClick={() => {
                                if (confirm(`Delete "${route.name}"?`)) {
                                    onClose();
                                    onDelete(route.id);
                                }
                            }}
                            className="px-4 py-2 cursor-pointer font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600 active:bg-red-700 transition-colors"
                        >
                            Delete Route
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RouteInfoModal;