import { memo } from 'react';

interface FilterButtonProps {
    isOpen: boolean;
    onClick: () => void;
    activeFilterCount: number;
}

const FilterButton = memo(function FilterButton({
    isOpen,
    onClick,
    activeFilterCount,
}: FilterButtonProps) {
    return (
        <button
            onClick={onClick}
            className="flex items-center sm:mr-1 cursor-pointer gap-2 px-3 py-1.5 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors relative"
        >
            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span className="text-gray-700">Filter</span>
            {activeFilterCount > 0 && (
                <span className="flex items-center justify-center w-5 h-5 text-xs font-medium text-white bg-blue-600 rounded-full -mr-1">
                    {activeFilterCount}
                </span>
            )}
        </button>
    );
});

export default FilterButton;