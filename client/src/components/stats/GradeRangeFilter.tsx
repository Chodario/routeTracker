import { memo } from 'react';

interface GradeRangeFilterProps {
    fullGradeList: string[];
    minGrade: string;
    maxGrade: string;
    onMinGradeChange: (grade: string) => void;
    onMaxGradeChange: (grade: string) => void;
    onClear: () => void;
}

const GradeRangeFilter = memo(function GradeRangeFilter({
    fullGradeList,
    minGrade,
    maxGrade,
    onMinGradeChange,
    onMaxGradeChange,
    onClear,
}: GradeRangeFilterProps) {
    const hasFilter = minGrade || maxGrade;

    return (
        <div className="flex flex-wrap items-center h-[57px] gap-3 bg-white rounded-lg shadow-sm p-3 border border-gray-200">
            <span className="text-sm font-medium text-gray-700">Grade Range:</span>
            
            <select
                value={minGrade}
                onChange={(e) => onMinGradeChange(e.target.value)}
                className="px-2 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
                <option value="">Min</option>
                {fullGradeList.map(grade => (
                    <option key={grade} value={grade}>{grade}</option>
                ))}
            </select>

            <span className="text-gray-400">to</span>

            <select
                value={maxGrade}
                onChange={(e) => onMaxGradeChange(e.target.value)}
                className="px-2 py-1 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >               
                {fullGradeList.map(grade => (
                    <option key={grade} value={grade}>{grade}</option>
                ))}
                <option value="">Max</option>
            </select>

            {hasFilter && (
                <button
                    onClick={onClear}
                    className="text-sm text-blue-600 hover:text-blue-800 cursor-pointer hover:underline transition-colors"
                >
                    Clear
                </button>
            )}
        </div>
    );
});

export default GradeRangeFilter;