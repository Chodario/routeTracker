import { memo } from 'react';

export type ClimbStyle = 'redpoint' | 'flash' | 'onsight';

interface StyleFilterProps {
    selectedStyles: ClimbStyle[];
    onToggleStyle: (style: ClimbStyle) => void;
    onClear: () => void;
}

const STYLE_OPTIONS: { value: ClimbStyle; label: string; dotClass: string }[] = [
    { value: 'redpoint', label: 'Redpoint', dotClass: 'bg-blue-600' },
    { value: 'flash', label: 'Flash', dotClass: 'bg-orange-500' },
    { value: 'onsight', label: 'Onsight', dotClass: 'bg-gray-700' },
];

const StyleFilter = memo(function StyleFilter({
    selectedStyles,
    onToggleStyle,
    onClear,
}: StyleFilterProps) {
    const isFiltered = selectedStyles.length > 0 && selectedStyles.length < STYLE_OPTIONS.length;

    return (
        <div className="flex flex-wrap items-center h-[57px] gap-3 bg-white rounded-lg shadow-sm p-3 border border-gray-200">
            <span className="text-sm font-medium text-gray-700">Style:</span>

            <div className="flex flex-wrap items-center gap-3">
                {STYLE_OPTIONS.map(({ value, label, dotClass }) => {
                    const checked = selectedStyles.includes(value);
                    const isLastChecked = checked && selectedStyles.length === 1;

                    return (
                        <div>
                        <label
                            key={value}
                            className={`inline-flex items-center gap-1.5 text-sm select-none ${
                                isLastChecked ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'
                            }`}
                        >
                            <input
                                type="checkbox"
                                checked={checked}
                                disabled={isLastChecked}
                                onChange={() => onToggleStyle(value)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                            />
                            <span className={`w-2.5 h-2.5 rounded-full ${dotClass}`} />
                            <span className="text-gray-700">{label}</span>
                        </label>
                        </div>
                    );
                })}
            </div>

            {isFiltered && (
                <button
                    type="button"
                    onClick={onClear}
                    className="text-sm text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                >
                    Reset
                </button>
            )}
        </div>
    );
});

export default StyleFilter;