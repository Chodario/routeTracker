function ListSkeleton({ count = 5 }: { count?: number }) {
    
    return (
        <div className="flex flex-col justify-center w-19/20">

            {Array.from({ length: count }).map((_, index) => (
                <div 
                    key={index} 
                    className='bg-white w-full border-b border-gray-200 flex items-center h-[40px] pr-2 animate-pulse'
                >
                    <div className="flex items-center justify-center min-w-[35px] w-[35px] border-r border-gray-300">
                        <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    </div>
                    
                    <div className="flex items-center justify-center min-w-[100px] w-[100px] border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </div>
                    
                    <div className="flex items-center justify-center min-w-[120px] md:w-1/4 w-3/8 border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    </div>
                    
                    <div className="flex items-center justify-center min-w-[55px] w-[55px] border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-10"></div>
                    </div>
                    
                    <div className="flex items-center justify-center min-w-[51px] w-[51px] border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-8"></div>
                    </div>
                    
                    <div className="flex items-center justify-center min-w-[45px] md:w-1/6 w-1/4 border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </div>
                    
                    <div className="hidden md:flex items-center justify-center min-w-[45px] w-1/6 border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </div>
                    
                    <div className="hidden md:flex items-center justify-center min-w-[45px] w-1/6 border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </div>
                    
                    <div className="hidden lg:flex items-center justify-center min-w-[45px] w-1/6 border-r border-gray-300 px-2">
                        <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </div>
                    
                    <div className="hidden lg:flex items-center justify-center min-w-[45px] w-1/5 px-2">
                        <div className="h-4 bg-gray-200 rounded w-16"></div>
                    </div>
                    
                    {/* ... */}

                    <div className='flex items-center justify-center min-w-[20px] w-[20px] block lg:hidden'>
                        <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ListSkeleton;