import { memo } from 'react';

interface GridSkeletonProps {
    count?: number;
}

const GridSkeleton = memo(function GridSkeleton({ count = 12 }: GridSkeletonProps) {
    return (
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4">
            {Array.from({ length: count }).map((_, index) => (
                <div 
                    key={index} 
                    className="bg-white rounded-xl shadow-[0_0px_8px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-300 animate-pulse"
                >
                    {/* Content area */}
                    <div className="p-5 space-y-3">
                        {/* Header: Name + Grade */}
                        <div className="flex justify-between items-start">
                            <div className="flex-1">
                                <div className="h-5 bg-gray-200 rounded w-3/4"></div>
                            </div>
                            <div className="h-6 bg-gray-200 rounded w-12 flex-shrink-0 ml-2"></div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                            <div className="h-5 bg-gray-200 rounded-full w-14"></div>
                            <div className="h-5 bg-gray-200 rounded-full w-12"></div>
                            <div className="h-5 bg-gray-200 rounded-full w-14"></div>
                        </div>

                        {/* Details */}
                        <div className="space-y-1.5 pt-1">
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                                <div className="h-4 bg-gray-200 rounded w-20"></div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                                <div className="h-4 bg-gray-200 rounded w-28"></div>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-4 h-4 bg-gray-200 rounded"></div>
                                <div className="h-4 bg-gray-200 rounded w-14"></div>
                            </div>
                        </div>

                        {/* Comment placeholder */}
                        <div className="mt-3 pt-3 border-t border-gray-100">
                            <div className="h-4 bg-gray-200 rounded w-full"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4 mt-1"></div>
                        </div>
                    </div>

                    {/* Footer actions */}
                    <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-2">
                        <div className="h-7 bg-gray-200 rounded w-14"></div>
                        <div className="h-7 bg-gray-200 rounded w-14"></div>
                    </div>
                </div>
            ))}
        </div>
    );
});

export default GridSkeleton;