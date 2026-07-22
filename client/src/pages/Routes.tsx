import RoutesTopBar from "../components/RoutesTopBar";
import RouteCard from "../components/RouteCard";
import { useState, useEffect, useMemo, useCallback } from "react";
import AddRouteModal from '../components/AddRouteModal';
import { createRoute, getUserRoutes, deleteRoute } from '../services/routeApi';
import ListSkeleton from "../components/skeletons/ListSkeleton";
import { updateRoute } from '../services/routeApi';
import SortDropdown from '../components/SortDropdown';
import type { SortOption } from "../components/SortDropdown";
import { getGradeIndex } from '../utils/gradeUtils';
import FilterPanel from '../components/FilterPanel';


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

type ViewMode = 'list' | 'grid';

const defaultFilters = {
    dateFrom: null as string | null,
    dateTo: null as string | null,
    sportGradeMin: null as string | null,
    sportGradeMax: null as string | null,
    boulderGradeMin: null as string | null,
    boulderGradeMax: null as string | null,
    styles: [] as string[],
    routeTypes: [] as string[],
};

function MyRoutes() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [routes, setRoutes] = useState<Route[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [viewMode, setViewMode] = useState<ViewMode>('list');
    const [isTogglingView, setIsTogglingView] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<SortOption>('date_desc');
    const [filters, setFilters] = useState(defaultFilters);
    const [showFilters, setShowFilters] = useState(false);


    const fetchRoutes = async () => {
        setLoading(true);
        setError('');
        try {
            const response = await getUserRoutes();
            setRoutes(response.routes || []);
        } catch (error: any) {
            console.error('Failed to fetch routes:', error);
            setError(error.message || 'Failed to load routes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoutes();
    }, []);

    const handleAddRoute = useCallback(() => {
        setIsModalOpen(true);
    }, []);

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSubmitRoute = useCallback(async (data: any) => {

        setIsLoading(true);

        try {

            const result = await createRoute(data);
            console.log('Route created:', result);
            
            setRoutes(prev => [result.route, ...prev]);
            
            setIsModalOpen(false);

        } catch (error) {

            console.error('Failed to create route:', error);
            alert('Failed to create route. Please try again.');

        } finally {

            setIsLoading(false);
        }
    }, []);

    const handleEditRoute = useCallback(async (id: number, data: any) => {

        try {

            const result = await updateRoute(id, data);
            setRoutes(prev => prev.map(route => 
                route.id === id ? { ...route, ...result.route } : route
            ));
            return result;

        } catch (error) {
            console.error('Failed to update route:', error);
            throw error;
        }
    }, []);

    const handleDeleteRoute = useCallback(async (id: number) => {

        if (!confirm('Are you sure you want to delete this route?')) return;
        
        try {

            await deleteRoute(id);
            setRoutes(prev => prev.filter(route => route.id !== id));

        } catch (error) {
            console.error('Failed to delete route:', error);
            alert('Failed to delete route');
        }
    }, []);

    const handleViewToggle = useCallback((mode: ViewMode) => {

        if (mode === viewMode) return;
        
        setIsTogglingView(true);
        setViewMode(mode);
        
        setTimeout(() => {
            setIsTogglingView(false);
        }, 100);
    }, [viewMode]);

    const handleSearch = useCallback((query: string) => {
        setSearchQuery(query);
    }, []);

    const availableRouteTypes = useMemo(() => {
        const types = new Set(routes.map(r => r.route_type));
        return Array.from(types);
    }, [routes]);


    const filteredAndSortedRoutes = useMemo(() => {

        let result = [...routes];

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase().trim();
            result = result.filter(route => 
                route.name.toLowerCase().includes(query) ||
                (route.crag && route.crag.toLowerCase().includes(query)) ||
                (route.city && route.city.toLowerCase().includes(query)) ||
                (route.country && route.country.toLowerCase().includes(query)) ||
                (route.grade && route.grade.toLowerCase().includes(query)) ||
                (route.belayer && route.belayer.toLowerCase().includes(query))
            )
        }


        if (filters.routeTypes.length > 0) {
            result = result.filter(r => filters.routeTypes.includes(r.route_type));
        }

        if (filters.styles.length > 0) {
            result = result.filter(r => filters.styles.includes(r.style));
        }

        if (filters.dateFrom) {
            result = result.filter(r => r.route_date && r.route_date >= filters.dateFrom);
        }
        if (filters.dateTo) {
            result = result.filter(r => r.route_date && r.route_date <= filters.dateTo);
        }

        if (filters.sportGradeMin || filters.sportGradeMax) {
            result = result.filter(r => {
                if (r.route_type === 'boulder') return true;
                const gradeIndex = getGradeIndex(r.grade, 'sport');
                const minIndex = filters.sportGradeMin ? getGradeIndex(filters.sportGradeMin, 'sport') : -Infinity;
                const maxIndex = filters.sportGradeMax ? getGradeIndex(filters.sportGradeMax, 'sport') : Infinity;
                return gradeIndex >= minIndex && gradeIndex <= maxIndex;
            });
        }

        if (filters.boulderGradeMin || filters.boulderGradeMax) {
            result = result.filter(r => {
                if (r.route_type !== 'boulder') return true;
                const gradeIndex = getGradeIndex(r.grade, 'boulder');
                const minIndex = filters.boulderGradeMin ? getGradeIndex(filters.boulderGradeMin, 'boulder') : -Infinity;
                const maxIndex = filters.boulderGradeMax ? getGradeIndex(filters.boulderGradeMax, 'boulder') : Infinity;
                return gradeIndex >= minIndex && gradeIndex <= maxIndex;
            });
        }


        result.sort((a, b) => {
            switch (sortBy) {
                case 'date_desc':
                    return new Date(b.route_date || b.created_at).getTime() - 
                           new Date(a.route_date || a.created_at).getTime();
                case 'date_asc':
                    return new Date(a.route_date || a.created_at).getTime() - 
                           new Date(b.route_date || b.created_at).getTime();
                case 'grade_desc':
                    return getGradeIndex(b.grade, b.route_type as 'sport' | 'boulder' | 'trad' | 'toprope') - 
                           getGradeIndex(a.grade, a.route_type as 'sport' | 'boulder' | 'trad' | 'toprope');
                case 'grade_asc':
                    return getGradeIndex(a.grade, a.route_type as 'sport' | 'boulder' | 'trad' | 'toprope') - 
                           getGradeIndex(b.grade, b.route_type as 'sport' | 'boulder' | 'trad' | 'toprope');
                case 'name_asc':
                    return a.name.localeCompare(b.name);
                case 'name_desc':
                    return b.name.localeCompare(a.name);
                default:
                    return 0;
            }
        });

        return result;
    }, [routes, searchQuery, sortBy, filters])

    const handleSortChange = useCallback((sort: SortOption) => {
        setSortBy(sort);
    }, []);

    const activeFilterCount = useMemo(() => {
        let count = 0;
        if (filters.dateFrom) count++;
        if (filters.dateTo) count++;
        if (filters.sportGradeMin) count++;
        if (filters.sportGradeMax) count++;
        if (filters.boulderGradeMin) count++;
        if (filters.boulderGradeMax) count++;
        count += filters.styles.length;
        count += filters.routeTypes.length;
        return count;
    }, [filters]);

    const handleFilterChange = useCallback((newFilters: any) => {
        setFilters(newFilters);
    }, [defaultFilters]);

    const handleClearFilters = useCallback(() => {
        setFilters(defaultFilters);
    }, []);

    return (
        <div className="w-full h-full bg-gray-50 mt-[50px]">
            <RoutesTopBar 
                onAddRoute={handleAddRoute}
                routeCount={filteredAndSortedRoutes.length}
                onSearch={handleSearch}
            />
            <div className="py-4 px-2 bg-gray-100 flex flex-col items-center">
                <div className="flex items-center justify-between w-19/20 mb-4">
                    <div className="text-sm text-gray-500">Showing routes</div>
                    <div className="flex items-center ml-auto mt-[1px]">    
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className="flex items-center mr-1 cursor-pointer gap-2 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                            </svg>
                            <span>Filter</span>
                            {activeFilterCount > 0 && (
                                <span className="flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-blue-600 rounded-full -mr-1">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                        <div className="ml-auto mr-5">
                            <SortDropdown 
                                sortBy={sortBy} 
                                onSortChange={handleSortChange} 
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
                        <button
                            onClick={() => handleViewToggle('list')}
                            className={`p-2 rounded cursor-pointer transition-colors ${
                                viewMode === 'list' 
                                    ? 'bg-white text-gray-900 shadow-sm' 
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                            title="List view"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <button
                            onClick={() => handleViewToggle('grid')}
                            className={`p-2 rounded cursor-pointer transition-colors ${
                                viewMode === 'grid' 
                                    ? 'bg-white text-gray-900 shadow-sm' 
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                            title="Grid view"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        </button>
                    </div>
                </div>
                {isTogglingView ? (
                    <ListSkeleton count={10} />
                ) : loading ? (
                    <ListSkeleton count={10} />
                ) : error ? (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                        <p className="text-red-600">{error}</p>
                        <button
                            onClick={fetchRoutes}
                            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                        >
                            Retry
                        </button>
                    </div>
                ) : routes.length === 0 ? (
                    <div className="bg-white rounded-lg shadow p-12 text-center">
                        <div className="text-6xl mb-4">🧗</div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No routes yet</h3>
                        <p className="text-gray-500 mb-4">Start tracking your climbing adventures!</p>
                        <button
                            onClick={handleAddRoute}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            + Add Your First Route
                        </button>
                    </div>
                ) : (
                    <div className={viewMode === 'list' ? 'flex flex-col justify-center w-19/20' : 'grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4'}>
                        
                        {viewMode === 'list' && (
                            <div className='bg-blue-100 text-gray-800 w-full border-b border-gray-200 flex items-center h-[30px] pr-2'>
                                <div className="text-center h-full font-bold flex items-center justify-center min-w-[35px] w-[35px] border-r border-gray-300">#</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[100px] w-[100px] border-r border-gray-300">Date</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[120px] md:w-1/4 w-3/8 border-r border-gray-300">Name</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[55px] w-[55px] border-r border-gray-300">Grade</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[51px] w-[51px] border-r border-gray-300">Style</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[45px] md:w-1/6 w-1/4 border-r border-gray-300">Crag</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[45px] w-1/6 border-r border-gray-300 hidden md:flex">City</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[45px] w-1/6 border-r border-gray-300 hidden md:flex">
                                    <div className="truncate">Country</div>
                                </div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[45px] w-1/6 lg:border-r border-gray-300 hidden lg:flex">Belayer</div>
                                <div className="text-[14px] h-full px-2 font-semibold flex items-center justify-center min-w-[45px] w-1/5 hidden lg:flex">Comment</div>
                                <div className='text-[14px] h-full px-2 min-w-[20px] w-[20px] block lg:hidden'>...</div>
                            </div>
                        )}

                        {filteredAndSortedRoutes.map((route, index) => (
                            <RouteCard
                                key={route.id}
                                route={route}
                                onDelete={handleDeleteRoute}
                                onEdit={handleEditRoute}
                                viewMode={viewMode}
                                index={index + 1}
                            />
                        ))}
                    </div>
                )}
            </div>
            <FilterPanel
                isOpen={showFilters}
                onClose={() => setShowFilters(false)}
                filters={filters}
                onFilterChange={handleFilterChange}
                onClear={handleClearFilters}
                availableRouteTypes={availableRouteTypes}
            />
            <AddRouteModal 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSubmit={handleSubmitRoute}
                isLoading={isLoading}
            />
        </div>
    )
}

export default MyRoutes;
