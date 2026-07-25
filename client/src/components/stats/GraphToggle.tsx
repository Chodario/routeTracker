import { memo } from 'react';

interface GraphToggleProps {
    graphView: 'chart' | 'pyramid';
    onToggle: (mode: 'chart' | 'pyramid') => void;
}

const TypeToggle = memo(function TypeToggle({ graphView, onToggle }: GraphToggleProps) {
    return (
        <div className="flex items-center h-[35px] p-1 bg-gray-50 mt-3">
            <button
                onClick={() => onToggle('chart')}
                className={`py-1 px-2 rounded-l cursor-pointer transition-colors duration-200 cursor-pointer text-[14px] ${
                    graphView === 'chart' 
                        ? 'bg-blue-100 text-gray-900' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-blue-50 active:bg-gray-200'
                }`}
                title="Chart"
            >
                Chart
            </button>
            <div className='w-[1px] h-[35px] bg-gray-300'></div>
            <button
                onClick={() => onToggle('pyramid')}
                className={`py-1 px-2 rounded-r cursor-pointer transition-colors duration-200 cursor-pointer text-[14px] ${
                    graphView === 'pyramid' 
                        ? 'bg-blue-100 text-gray-900' 
                        : 'text-gray-500 hover:text-gray-700 hover:bg-blue-50 active:bg-gray-200'
                }`}
                title="Pyramid"
            >
                Pyramid
            </button>
        </div>
    );
});

export default TypeToggle;