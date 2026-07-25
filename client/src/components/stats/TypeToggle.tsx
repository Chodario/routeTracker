import { memo } from 'react';

interface TypeToggleProps {
    activeTab: 'sport' | 'boulder';
    onToggle: (mode: 'sport' | 'boulder') => void;
}

const TypeToggle = memo(function TypeToggle({ activeTab, onToggle }: TypeToggleProps) {
    return (
        <div className="flex items-center h-[35px] p-1 bg-white">
            <button
                onClick={() => onToggle('sport')}
                className={`py-1 px-2 rounded-l cursor-pointer transition-colors duration-200 cursor-pointer text-[14px] ${
                    activeTab === 'sport' 
                        ? 'bg-blue-100 text-gray-900' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-blue-50 active:bg-gray-200'
                }`}
                title="Sport Routes"
            >
                Sport routes
            </button>
            <div className='w-[1px] h-[35px] bg-gray-300'></div>
            <button
                onClick={() => onToggle('boulder')}
                className={`py-1 px-2 rounded-r cursor-pointer transition-colors duration-200 cursor-pointer text-[14px] ${
                    activeTab === 'boulder' 
                        ? 'bg-blue-100 text-gray-900' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-blue-50 active:bg-gray-200'
                }`}
                title="Boulders"
            >
                Boulders
            </button>
        </div>
    );
});

export default TypeToggle;