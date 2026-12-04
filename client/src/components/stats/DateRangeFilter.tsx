import { memo } from 'react';

interface DateRangeFilterProps {
    startDate: string;
    endDate: string;
    onStartDateChange: (date: string) => void;
    onEndDateChange: (date: string) => void;
    onClear: () => void;
}

const DateRangeFilter = memo(function DateRangeFilter({
    startDate,
    endDate,
    onStartDateChange,
    onEndDateChange,
    onClear,
}: DateRangeFilterProps) {

    const hasFilter = Boolean(startDate || endDate);

    return (
        <div className="flex flex-wrap items-center h-[57px] gap-3 bg-white rounded-lg shadow-sm p-3 border border-gray-200">
            <span className='text-sm font-medium text-gray-700'>Date Range:</span>

            <input
                type="date"
                value={startDate}
                max={endDate || undefined}
                onChange={(e) => onStartDateChange(e.target.value)}
                aria-label="Start date"
                className='px-2 py-1 text-[12px] max-w-[120px] text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            />

            <span className='text-gray-400'>to</span>    

            <input
                type="date"
                value={endDate}
                min={startDate || undefined}
                onChange={(e) => onEndDateChange(e.target.value)}
                aria-label="Start date"
                className='px-2 py-1 w-[114px] text-[12px] text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent'
            />

            {hasFilter && (
                <button
                    onClick={onClear}
                    className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer hover:underline transition-colors"
                >
                    Clear
                </button>
            )}
        </div>
    )
});

export default DateRangeFilter;