import { memo } from 'react';

interface BulkActionsBarProps {
    selectedCount: number;
    onClear: () => void;
    onEdit: () => void;
    onBulkUpdate: (updates: any) => void;
    onBulkDelete: () => void;
}

const BulkActionsBar = memo(function BulkActionsBar({
    selectedCount,
    onClear,
    onEdit,
    onBulkUpdate,
    onBulkDelete,
}: BulkActionsBarProps) {
    return (
        <div className="w-full px-3 py-2 mt-2 xl:mt-0 bg-blue-50 border border-blue-200 rounded-lg flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-blue-800">
                    {selectedCount} route{selectedCount > 1 ? 's' : ''} selected
                </span>
                <button
                    onClick={onClear}
                    className="text-sm cursor-pointer hover:underline text-blue-600 hover:text-blue-800 transition-colors"
                >
                    Clear All
                </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
                <button
                    onClick={onEdit}
                    className="px-3 py-1.5 cursor-pointer text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-1.5"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                    Edit Selected
                </button>
                <button
                    onClick={() => onBulkUpdate({ visibility: 'public' })}
                    className="px-3 py-1.5 h-[32px] cursor-pointer text-sm bg-blue-200 border border-gray-400 text-gray-900 rounded-lg hover:bg-blue-300 transition-colors"
                >
                    Make Public
                </button>
                <button
                    onClick={() => onBulkUpdate({ visibility: 'private' })}
                    className="px-3 py-1.5 h-[32px] cursor-pointer text-sm bg-gray-200 border border-gray-400 text-gray-900 rounded-lg hover:bg-gray-300 transition-colors"
                >
                    Make Private
                </button>
                <button
                    onClick={onBulkDelete}
                    className="px-3 py-1.5 h-[32px] cursor-pointer font-semibold text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center gap-1.5"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                </button>
            </div>
        </div>
    );
});

export default BulkActionsBar;