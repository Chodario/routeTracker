import { useEffect, useRef, useState } from "react";

interface RoutesTopBarProps {
    onAddRoute: () => void;
    routeCount?: number;
    onSearch?: (query: string) => void;
    searchQuery?: string;
}

function RoutesTopBar({ onAddRoute, routeCount = 0, onSearch }: RoutesTopBarProps ) {

    const [localQuery, setLocalQuery] = useState('');
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const isFirstRender = useRef(true);

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
        setLocalQuery(value);

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        if (value.trim()) {
            timeoutRef.current = setTimeout(() => {
                onSearch(value);
            }, 300);
        } else {
            onSearch(value);
        }
    };
    const handleClear = () => {
        setLocalQuery('');
        onSearch('');
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div className="fixed top-0 md:left-[150px] left-0 right-0 z-20 bg-white shadow-sm">
            <div className="flex items-center px-6 h-[52px]">
                <div className="flex items-center gap-2 mr-auto">
                    <div className="h-[30px] text-lg font-semibold text-gray-800">Routes</div>
                    <div className="h-[18px] text-sm text-gray-500">{routeCount} total</div>
                </div>
                <div className="flex w-[35%] max-w-[500px] mr-2">
                    <div className="relative w-full">
                        <svg 
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <input
                            type="text"
                            value={localQuery}
                            onChange={handleSearchChange}
                            placeholder="Search routes..."
                            className="w-full pl-9 pr-4 py-1.5 text-sm bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white focus:border-blue-500 transition-all"
                        />
                        {localQuery && (
                            <button
                                onClick={handleClear}
                                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-200 transition-colors"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
                <button 
                    className="flex items-center ml-auto cursor-pointer gap-1.5 px-3.5 pl-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-md active:bg-blue-700"
                    onClick={onAddRoute}
                >+ Add route</button>
            </div>    
        </div>
    )
}

export default RoutesTopBar;