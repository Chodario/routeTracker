import { useState, useEffect, useMemo } from 'react';
import { sportGrades, boulderGrades, getGradeIndex } from '../utils/gradeUtils';
import { getUserRoutes } from '../services/routeApi';

import StatsTopBar from '../components/stats/StatsTopBar';
import RouteChart from '../components/stats/RouteChart';
import RoutePyramid from '../components/stats/RoutePyramid';
import GraphToggle from '../components/stats/GraphToggle';
import StyleLabels from '../components/stats/StyleLabels';
import GradeRangeFilter from '../components/stats/GradeRangeFilter';
import DateRangeFilter from '../components/stats/DateRangeFilter';
import StyleFilter from '../components/stats/StyleFilter';


interface Route {
    id: number;
    name: string;
    grade: string;
    route_type: string;
    style: string;
    route_date: string | null;
    height: number | null;
    crag: string | null;
    city: string | null;
    country: string | null;
    belayer: string | null;
    comment: string | null;
    visibility: string;
    created_at: string;
    updated_at: string;
}

interface GradeStats {
    [grade: string]: {
        total: number;
        onsight: number;
        flash: number;
        redpoint: number;
    };
}

function Stats() {

    const [routes, setRoutes] = useState<Route[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [activeTab, setActiveTab] = useState<'sport' | 'boulder'>('sport');
    // const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
    const [graphView, setGraphView] = useState<'chart' | 'pyramid'>('chart');

    const [minGrade, setMinGrade] = useState<string>('');
    const [maxGrade, setMaxGrade] = useState<string>('');

    const [startDate, setStartDate] = useState<string>('');
    const [endDate, setEndDate] = useState<string>('');

    const ALL_STYLES: ClimbStyle[] = ['redpoint', 'flash', 'onsight'];
    const [selectedStyles, setSelectedStyles] = useState<ClimbStyle[]>(ALL_STYLES);

    const handleToggleStyle = (style: ClimbStyle) => {
        setSelectedStyles(prev => {
            if (prev.includes(style)) {
                if (prev.length === 1) return prev; // keep at least one active
                return prev.filter(s => s !== style);
            }
            return [...prev, style];
        });
    };

    // Fetch user routes
    const fetchRoutes = async () => {
        setLoading(true);
        try {
            const response = await getUserRoutes();
            setRoutes(response.routes || []);
        } catch (error: any) {
            setError(error.message || 'Failed to load routes');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {    
        fetchRoutes();
    }, []);

    const handleTabToggle = (string: 'sport' | 'boulder') => {
        setActiveTab(string);
    }

    const handleGraphToggle = (string: 'chart' | 'pyramid') => {
        setGraphView(string);
    }

    // Filter routes by type
    // const sportRoutes = useMemo(() => routes.filter(r => r.route_type === 'sport'), [routes]);
    // const boulderRoutes = useMemo(() => routes.filter(r => r.route_type === 'boulder'), [routes]);

    // Build grade distribution structure
    const gradeDistribution = useMemo(() => {

        const typeRoutes = activeTab === 'sport' 
            ? routes.filter(r => r.route_type === 'sport')
            : routes.filter(r => r.route_type === 'boulder');

        const activeRoutes = typeRoutes.filter(r => {
            if (!startDate && !endDate) return true;
            if (!r.route_date) return false;

            const dateOnly = r.route_date.slice(0, 10);
            if (startDate && dateOnly < startDate) return false;
            if (endDate && dateOnly > endDate) return false;
            return true;
        })

        if (activeRoutes.length === 0) {
            return {};
        }
        
        const gradeList = activeTab === 'sport' ? sportGrades : boulderGrades;

        const userGrades = activeRoutes.map(r => r.grade);
        const uniqueUserGrades = [...new Set(userGrades)];
        
        const gradeIndexes = uniqueUserGrades.map(g => ({
            grade: g,
            index: getGradeIndex(g, activeTab)
        }));

        const minIndex = Math.min(...gradeIndexes.map(g => g.index));
        const maxIndex = Math.max(...gradeIndexes.map(g => g.index));
        
        const minGrade = gradeList[minIndex] || gradeList[0];
        const maxGrade = gradeList[maxIndex] || gradeList[gradeList.length - 1];

        const minGradeIndex = gradeList.indexOf(minGrade);
        const maxGradeIndex = gradeList.indexOf(maxGrade);
        
        const gradeRange = gradeList.slice(minGradeIndex, maxGradeIndex + 1);

        const distribution: GradeStats = {};
        
        gradeRange.forEach(grade => {
            distribution[grade] = { total: 0, onsight: 0, flash: 0, redpoint: 0 };
        });

        // Fill with data
        activeRoutes.forEach(route => {
            if (distribution[route.grade]) {
                distribution[route.grade].total++;
                if (route.style === 'onsight') distribution[route.grade].onsight++;
                else if (route.style === 'flash') distribution[route.grade].flash++;
                else if (route.style === 'redpoint') distribution[route.grade].redpoint++;
            }
        });

        return distribution;
    }, [routes, activeTab, startDate, endDate]);

    const fullGradeList = activeTab === 'sport' ? sportGrades : boulderGrades;

    // Clear grade range filters
    const handleClearGrades = () => {
        setMinGrade('');
        setMaxGrade('');
    };

    const handleClearDates = () => {
        setStartDate('');
        setEndDate('');
    };

    const handleClearStyles = () => {
        setSelectedStyles(ALL_STYLES);
    };


    // Filter distribution based on selected grade range
    const filteredDistribution = useMemo(() => {

        const activeStyleSet = new Set(
            selectedStyles.length > 0 ? selectedStyles : ALL_STYLES
        );

        const userGrades = Object.keys(gradeDistribution);

        if (userGrades.length === 0) {
            return {};
        }

        let minIdx = 0;
        let maxIdx = fullGradeList.length - 1;

        if (minGrade || maxGrade) {
            const userGradeIndexes = userGrades
                .map(g => fullGradeList.indexOf(g))
                .filter(idx => idx >= 0);

            if (userGradeIndexes.length === 0) {
                return {};
            }

            const userMinIndex = Math.min(...userGradeIndexes);
            const userMaxIndex = Math.max(...userGradeIndexes);

            minIdx = minGrade
                ? Math.max(fullGradeList.indexOf(minGrade), userMinIndex)
                : userMinIndex;

            maxIdx = maxGrade
                ? Math.min(fullGradeList.indexOf(maxGrade), userMaxIndex)
                : userMaxIndex;

            if (minIdx > maxIdx) {
                return {};
            }
        }
        
        const filtered: GradeStats = {};
        Object.keys(gradeDistribution).forEach(grade => {
            const idx = fullGradeList.indexOf(grade);
            if (idx >= minIdx && idx <= maxIdx) {
                const base = gradeDistribution[grade];
                const redpoint = activeStyleSet.has('redpoint') ? base.redpoint : 0;
                const flash = activeStyleSet.has('flash') ? base.flash : 0;
                const onsight = activeStyleSet.has('onsight') ? base.onsight : 0;

                filtered[grade] = {
                    redpoint,
                    flash,
                    onsight,
                    total: redpoint + flash + onsight,
                };
            }
        });

        return filtered;
    }, [gradeDistribution, minGrade, maxGrade, fullGradeList, selectedStyles]);

    // Calculate max for bar scaling
    const filteredMaxCount = useMemo(() => {
        let max = 0;
        Object.values(filteredDistribution).forEach(data => {
            if (data.total > max) max = data.total;
        });
        return max || 1;
    }, [filteredDistribution]);

    return (
        <div className="w-full min-h-full bg-gray-50 pt-[55px] pb-[80px] md:pb-0">
            <StatsTopBar 
                onToggle={handleTabToggle}
                activeTab={activeTab}
            />
            <div className='w-full flex flex-col items-center'>
                <div className='flex flex-col items-center pt-14 md:pb-4 pb-[0px]'>
                    {graphView === 'chart' && (
                        <RouteChart 
                            distribution={filteredDistribution}
                            maxCount={filteredMaxCount}
                        />
                    )}
                    {graphView === 'pyramid' && (
                        <div className='border'>
                            <RoutePyramid 
                                distribution={filteredDistribution}
                                maxCount={filteredMaxCount}
                            />
                        </div>
                    )}
                    <div className='mt-4 mb-2'>
                        <StyleLabels />
                    </div>
                    <div className='mt-3'>
                        <div className='flex flex-wrap items-center justify-center gap-2 mb-4'>
                            <GradeRangeFilter 
                                fullGradeList={fullGradeList}
                                maxGrade={maxGrade}
                                minGrade={minGrade}
                                onMaxGradeChange={setMaxGrade}
                                onMinGradeChange={setMinGrade}
                                onClear={handleClearGrades}
                            />
                            <DateRangeFilter
                                startDate={startDate}
                                endDate={endDate}
                                onStartDateChange={setStartDate}
                                onEndDateChange={setEndDate}
                                onClear={handleClearDates}
                            />
                            <StyleFilter
                                selectedStyles={selectedStyles}
                                onToggleStyle={handleToggleStyle}
                                onClear={handleClearStyles}
                            />
                        </div>
                    </div>
                    <div className='mb-4'>
                        <GraphToggle 
                            graphView={graphView}
                            onToggle={handleGraphToggle}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Stats;