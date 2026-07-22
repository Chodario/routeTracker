

function RoutesTopBar({ onAddRoute, routeCount }) {

    return (
        <div className="fixed top-0 md:left-[150px] left-0 right-0 z-20 bg-white shadow-sm">
            <div className="flex items-center justify-between px-6 h-[52px]">
                <div className="flex items-center gap-3">
                    <div className="h-[30px] text-lg font-semibold text-gray-800">Routes</div>
                    <div className="h-[18px] text-sm text-gray-500">{routeCount} total</div>
                </div>
                <button 
                    className="flex items-center cursor-pointer gap-1.5 px-3.5 pl-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors duration-200 hover:shadow-md active:bg-blue-700"
                    onClick={onAddRoute}
                >+ Add route</button>
            </div>    
        </div>
    )
}

export default RoutesTopBar;