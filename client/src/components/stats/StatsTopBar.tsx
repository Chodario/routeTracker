import TypeToggle from "./TypeToggle";

function StatsTopBar({ activeTab, onToggle }) {

    return(
        <div className="fixed top-0 flex md:left-[150px] left-0 right-0 z-20 bg-white shadow-sm">
            <div className="flex items-center px-6 h-[52px]">
                Stats
            </div>
            <div className="flex items-center ml-auto mr-4">
                <TypeToggle 
                    onToggle={onToggle}
                    activeTab={activeTab}
                />
            </div>
        </div>
    )
}

export default StatsTopBar;