import { memo } from 'react';
import { ClipboardDocumentCheckIcon } from "@heroicons/react/24/outline";
import type { SortOption } from './SortDropdown';

import SortDropdown from './SortDropdown';
import ViewToggle from './ViewToggle';
import FilterButton from './FilterButton';


interface RoutesToolbarProps {
    routeCount: number;
    paginatedCount: number;
    isBulkMode: boolean;
    onToggleBulkMode: () => void;
    showFilters: boolean;
    onToggleFilters: () => void;
    activeFilterCount: number;
    sortBy: SortOption;
    onSortChange: (sort: SortOption) => void;
    viewMode: 'list' | 'grid';
    onViewToggle: (mode: 'list' | 'grid') => void;
}

const RoutesToolbar = memo(function RoutesToolbar({
    routeCount,
    paginatedCount,
    isBulkMode,
    onToggleBulkMode,
    showFilters,
    onToggleFilters,
    activeFilterCount,
    sortBy,
    onSortChange,
    viewMode,
    onViewToggle,
}: RoutesToolbarProps) {

    return (
        <div className="flex items-center justify-between w-19/20">
            <div className="flex items-center w-full flex-col xl:flex-row">
                <div className="flex items-center w-full">
                    {/* Route Count */}
                    <div className="text-sm text-gray-500 mr-1 mt-[1px]">
                        Showing {paginatedCount} of {routeCount} routes
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center ml-auto mt-[1px]">
                        {/* Bulk Mode Toggle */}
                        <button
                            onClick={onToggleBulkMode}
                            className={`flex items-center cursor-pointer mr-1.5 gap-1.5 px-3 pr-3.5 py-1.5 text-sm rounded-lg transition-colors duration-200 ${
                                isBulkMode 
                                    ? 'bg-gray-300 min-w-[113px] text-gray-900 hover:bg-gray-400 active:bg-gray-500' 
                                    : 'bg-gray-100 min-w-[131px] text-gray-600 hover:bg-gray-200 active:bg-gray-300'
                            }`}
                        >
                            <ClipboardDocumentCheckIcon className="w-4 h-4" />
                            {isBulkMode ? 'Exit Select' : 'Select Routes'}
                        </button>

                        {/* Filter + Sort */}
                        <div className="flex sm:flex-row flex-col pr-4">
                            <FilterButton
                                isOpen={showFilters}
                                onClick={onToggleFilters}
                                activeFilterCount={activeFilterCount}
                            />
                            <div className="ml-auto">
                                <SortDropdown sortBy={sortBy} onSortChange={onSortChange} />
                            </div>
                        </div>
                    </div>

                    {/* View Toggle */}
                    <ViewToggle viewMode={viewMode} onToggle={onViewToggle} />
                </div>
            </div>
        </div>
    );
});

export default RoutesToolbar;