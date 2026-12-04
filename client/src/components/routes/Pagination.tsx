import { memo } from 'react';
import { useWindowWidth } from '../../hooks/useWindowWidth';


interface PaginationProps {
    currentPage: number;
    totalPages: number;
    itemsPerPage: number;
    itemsPerPageOptions?: number[];
    onPageChange: (page: number) => void;
    onItemsPerPageChange: (itemsPerPage: number) => void;
    totalItems: number;
}

const Pagination = memo(function Pagination({
    currentPage,
    totalPages,
    itemsPerPage,
    itemsPerPageOptions = [25, 50, 100],
    onPageChange,
    onItemsPerPageChange,
    totalItems,
}: PaginationProps) {

    const windowWidth = useWindowWidth();

    let delta = 2;
    if (windowWidth < 768) {
        delta = 1;
    } else if (windowWidth < 1024) {
        delta = 2;
    } else {
        delta = 3;
    }

    // Calculate visible page numbers
    const getVisiblePages = () => {

        const pages: (number | string)[] = [];

        if (totalPages <= 1) return [1];

        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
            return pages;
        }

        pages.push(1);

        let start = Math.max(2, currentPage - delta);
        let end = Math.min(totalPages - 1, currentPage + delta);

        if (start > 2) {
            pages.push('...');
        }

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        if (end < totalPages - 1) {
            pages.push('...');
        }

        pages.push(totalPages);

        return pages;
    };

    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    return (
        <div className="flex items-center justify-center w-19/20 mt-6 pt-4 pb-2 md:mb-0 mb-15 border-t border-gray-200">
            {/* Items info */}
            <div className="text-sm text-gray-500 mr-auto w-[300px]">
                Showing {startItem}–{endItem} of {totalItems} routes
            </div>

            <div className="flex items-center w-full gap-4">
                {/* Items per page selector */}
                <div className="flex items-center gap-2 mr-auto">
                    <label className="text-sm text-gray-500">Show:</label>
                    <select
                        value={itemsPerPage}
                        onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
                        className="px-2 py-1 text-sm cursor-pointer bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {itemsPerPageOptions.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Page buttons */}
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => onPageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-3 py-1 w-[35px] text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        ←
                    </button>

                    {getVisiblePages().map((page, index) => {
                        
                        if (page === '...') {
                            return (
                                <span key={`ellipsis-${index}`} className="px-1 text-gray-400">
                                    …
                                </span>
                            );
                        }

                        return (
                            <button
                                key={index}
                                onClick={() => onPageChange(page as number)}
                                className={`px-3 py-1 w-[30px] flex items-center justify-center cursor-pointer text-sm rounded-lg transition-colors ${
                                    page === currentPage
                                        ? 'bg-blue-600 text-white font-semibold'
                                        : 'bg-white border border-gray-300 hover:bg-gray-50'
                                }`}
                            >
                                {page}
                            </button>
                        );
                    })}

                    <button
                        onClick={() => onPageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 w-[35px] flex items-center justify-center text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                        →
                    </button>
                </div>
            </div>
        </div>
    );
});

export default Pagination;