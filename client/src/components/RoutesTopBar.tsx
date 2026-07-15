

function RoutesTopBar({ onAddRoute, routeCount }) {

    return (
        <div className="sticky top-0 flex items-center h-[40px] w-full border-b border-black">
            <div>RoutesTopBar</div>
            <button 
                className="ml-auto mr-[10px] flex"
                onClick={onAddRoute}
            >+ Add route</button>
        </div>
    )
}

export default RoutesTopBar;