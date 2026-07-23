import { memo } from 'react';

interface ViewToggleProps {
    viewMode: 'list' | 'grid';
    onToggle: (mode: 'list' | 'grid') => void;
}

const ViewToggle = memo(function ViewToggle({ viewMode, onToggle }: ViewToggleProps) {
    return (
        <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
            <button
                onClick={() => onToggle('list')}
                className={`p-2 rounded cursor-pointer transition-colors ${
                    viewMode === 'list' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                }`}
                title="List view"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            <button
                onClick={() => onToggle('grid')}
                className={`p-2 rounded cursor-pointer transition-colors ${
                    viewMode === 'grid' 
                        ? 'bg-white text-gray-900 shadow-sm' 
                        : 'text-gray-500 hover:text-gray-700'
                }`}
                title="Grid view"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            </button>
        </div>
    );
});

export default ViewToggle;