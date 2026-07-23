import { useEffect, useRef, memo, useLayoutEffect } from 'react';
import { sportGrades, boulderGrades } from '../../utils/gradeUtils';

interface FilterPanelProps {
    isOpen: boolean;
    onClose: () => void;
    filters: any;
    onFilterChange: (filters: any) => void;
    onClear: () => void;
    availableRouteTypes: string[];
}

const FilterPanel = memo(function FilterPanel({ 
    isOpen, 
    onClose, 
    filters, 
    onFilterChange, 
    onClear,
    availableRouteTypes,
}: FilterPanelProps) {

    const panelRef = useRef<HTMLDivElement>(null);

    // Close on Escape key
    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            document.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, onClose]);

    const handleBackdropClick = (e: React.MouseEvent) => {
        if (e.target === e.currentTarget) onClose();
    };

    const showSportGrades = filters.routeTypes.length === 0 || filters.routeTypes.includes('sport');
    const showBoulderGrades = filters.routeTypes.length === 0 || filters.routeTypes.includes('boulder');

    return (
        <>
            {/* Backdrop - always rendered but opacity changes */}
            <div 
                className={`
                    fixed inset-0 z-40 bg-black/30 backdrop-blur-sm
                    transition-opacity duration-300 ease-in-out
                    ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                `}
                onClick={handleBackdropClick}
            />

            {/* Panel - Slides in from right */}
            <div 
                ref={panelRef}
                className={`
                    fixed top-0 right-0 z-50
                    w-full max-w-md h-full bg-white shadow-2xl
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? 'translate-x-0' : 'translate-x-full'}
                `}
            >
                {/* Header */}
                <div className="sticky top-0 flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                    <div className="flex items-center gap-3">
                        <button
                            onClick={onClear}
                            className="text-sm text-gray-500 cursor-pointer hover:underline hover:text-gray-700 transition-colors"
                        >
                            Clear All
                        </button>
                        <button
                            onClick={onClose}
                            className="p-1 text-gray-400 cursor-pointer hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Filter Content */}
                <div className="flex-1 p-6 space-y-6 overflow-y-auto max-h-[calc(100vh-135px)]">
                    {/* Date Range */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">📅 Date Range</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="date"
                                value={filters.dateFrom || ''}
                                onChange={(e) => onFilterChange({ ...filters, dateFrom: e.target.value || null })}
                                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <span className="text-gray-400">to</span>
                            <input
                                type="date"
                                value={filters.dateTo || ''}
                                onChange={(e) => onFilterChange({ ...filters, dateTo: e.target.value || null })}
                                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    </div>

                    {/* Grade Range - Sport */}
                    {showSportGrades && (
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">📊 Grade Range (Sport)</label>
                            <div className="flex items-center gap-2">
                                <select
                                    value={filters.sportGradeMin || ''}
                                    onChange={(e) => onFilterChange({ ...filters, sportGradeMin: e.target.value || null })}
                                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Min</option>
                                    {sportGrades.map(grade => (
                                        <option key={grade} value={grade}>{grade}</option>
                                    ))}
                                </select>
                                <span className="text-gray-400">to</span>
                                <select
                                    value={filters.sportGradeMax || ''}
                                    onChange={(e) => onFilterChange({ ...filters, sportGradeMax: e.target.value || null })}
                                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Max</option>
                                    {sportGrades.map(grade => (
                                        <option key={grade} value={grade}>{grade}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Grade Range - Boulder */}
                    {showBoulderGrades && (
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-700">📊 Grade Range (Boulder)</label>
                            <div className="flex items-center gap-2">
                                <select
                                    value={filters.boulderGradeMin || ''}
                                    onChange={(e) => onFilterChange({ ...filters, boulderGradeMin: e.target.value || null })}
                                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Min</option>
                                    {boulderGrades.map(grade => (
                                        <option key={grade} value={grade}>{grade}</option>
                                    ))}
                                </select>
                                <span className="text-gray-400">to</span>
                                <select
                                    value={filters.boulderGradeMax || ''}
                                    onChange={(e) => onFilterChange({ ...filters, boulderGradeMax: e.target.value || null })}
                                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                                >
                                    <option value="">Max</option>
                                    {boulderGrades.map(grade => (
                                        <option key={grade} value={grade}>{grade}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* Style Checkboxes */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">🎯 Style</label>
                        <div className="flex flex-wrap gap-4">
                            {[
                                { value: 'red_point', label: 'RP', full: 'Red Point' },
                                { value: 'onsight', label: 'OS', full: 'Onsight' },
                                { value: 'flash', label: 'F', full: 'Flash' },
                            ].map((style) => (
                                <label key={style.value} className="flex items-center gap-2 text-sm cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={filters.styles.includes(style.value)}
                                        onChange={() => {
                                            const newStyles = filters.styles.includes(style.value)
                                                ? filters.styles.filter((s: string) => s !== style.value)
                                                : [...filters.styles, style.value];
                                            onFilterChange({ ...filters, styles: newStyles });
                                        }}
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                    />
                                    <span className="font-medium text-gray-700">{style.label}</span>
                                    <span className="text-xs text-gray-400">({style.full})</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Route Type Checkboxes */}
                    <div className="space-y-2">
                        <label className="block text-sm font-medium text-gray-700">🧗 Route Type</label>
                        <div className="flex flex-wrap gap-3">
                            {availableRouteTypes.map((type: string) => (
                                <label key={type} className="flex items-center gap-2 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={filters.routeTypes.includes(type)}
                                        onChange={() => {
                                            const newTypes = filters.routeTypes.includes(type)
                                                ? filters.routeTypes.filter((t: string) => t !== type)
                                                : [...filters.routeTypes, type];
                                            onFilterChange({ ...filters, routeTypes: newTypes });
                                        }}
                                        className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                                    />
                                    <span className="capitalize">{type}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="fixed left-0 right-0 bottom-0 mt-auto bottom-0 h-[72px] border px-6 py-4 bg-white border-t border-gray-200">
                    <button
                        onClick={onClose}
                        className="w-full cursor-pointer px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        Apply Filters
                    </button>
                </div>
            </div>
        </>
    );
})

export default FilterPanel;