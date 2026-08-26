

function TypeLabels() {

    return(
        <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-1">
                <div className="bg-gray-700 rounded-full w-3 h-3"></div>
                <div className="text-xs text-gray-700">Onsight</div>
            </div>
            <div className="flex items-center">
                <div className="bg-orange-500 rounded-full w-3 h-3"></div>
                <div className="text-xs text-orange-500 ml-1">Flash</div>
            </div>
            <div className="flex items-center">
                <div className="bg-blue-600 rounded-full w-3 h-3"></div>
                <div className="text-xs text-blue-600 ml-1">Red Point</div>
            </div>
        </div>
    )
}

export default TypeLabels