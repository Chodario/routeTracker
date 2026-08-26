import { useState, useEffect, useMemo } from 'react';
import { sportGrades, boulderGrades, getGradeIndex } from '../utils/gradeUtils';
import { getUserRoutes } from '../services/routeApi';

import StatsTopBar from '../components/stats/StatsTopBar';
import RouteChart from '../components/stats/RouteChart';
import RoutePyramid from '../components/stats/RoutePyramid';
import GraphToggle from '../components/stats/GraphToggle';
import StyleLabels from '../components/stats/StyleLabels';
import GradeRangeFilter from '../components/stats/GradeRangeFilter';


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
        red_point: number;
    };
}

function Stats() {

    const [routes, setRoutes] = useState<Route[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [activeTab, setActiveTab] = useState<'sport' | 'boulder'>('sport');
    const [selectedGrades, setSelectedGrades] = useState<string[]>([]);
    const [graphView, setGraphView] = useState<'chart' | 'pyramid'>('chart');

    const [minGrade, setMinGrade] = useState<string>('');
    const [maxGrade, setMaxGrade] = useState<string>('');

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
    const sportRoutes = useMemo(() => routes.filter(r => r.route_type === 'sport'), [routes]);
    const boulderRoutes = useMemo(() => routes.filter(r => r.route_type === 'boulder'), [routes]);

    // Build grade distribution structure
    const gradeDistribution = useMemo(() => {

        const activeRoutes = activeTab === 'sport' 
            ? routes.filter(r => r.route_type === 'sport')
            : routes.filter(r => r.route_type === 'boulder');
        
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
            distribution[grade] = { total: 0, onsight: 0, flash: 0, red_point: 0 };
        });

        // Fill with data
        activeRoutes.forEach(route => {
            if (distribution[route.grade]) {
                distribution[route.grade].total++;
                if (route.style === 'onsight') distribution[route.grade].onsight++;
                else if (route.style === 'flash') distribution[route.grade].flash++;
                else if (route.style === 'red_point') distribution[route.grade].red_point++;
            }
        });

        return distribution;
    }, [routes, activeTab]);

    const fullGradeList = activeTab === 'sport' ? sportGrades : boulderGrades;

    // Clear grade range filters
    const handleClearGrades = () => {
        setMinGrade('');
        setMaxGrade('');
    };

    // Filter distribution based on selected grade range
    const filteredDistribution = useMemo(() => {

        if (!minGrade && !maxGrade) {
            return gradeDistribution;
        }

        const userGrades = Object.keys(gradeDistribution);

        if (userGrades.length === 0) {
            return {};
        }

        const userGradeIndexes = userGrades.map(g => fullGradeList.indexOf(g));
        const userMinIndex = Math.min(...userGradeIndexes);
        const userMaxIndex = Math.max(...userGradeIndexes);

        const minIdx = minGrade 
        ? Math.max(fullGradeList.indexOf(minGrade), userMinIndex)
        : userMinIndex;

        const maxIdx = maxGrade 
        ? Math.min(fullGradeList.indexOf(maxGrade), userMaxIndex)
        : userMaxIndex;

        if (minIdx > maxIdx) {
            return {};
        }
        
        const filtered: GradeStats = {};
        Object.keys(gradeDistribution).forEach(grade => {
            const idx = fullGradeList.indexOf(grade);
            if (idx >= minIdx && idx <= maxIdx) {
                filtered[grade] = gradeDistribution[grade];
            }
        });

        return filtered;
    }, [gradeDistribution, minGrade, maxGrade, fullGradeList]);

    // Calculate max for bar scaling
    const filteredMaxCount = useMemo(() => {
        let max = 0;
        Object.values(filteredDistribution).forEach(data => {
            if (data.total > max) max = data.total;
        });
        return max || 1;
    }, [filteredDistribution]);

    return (
        <div className="w-full h-full bg-gray-50 pt-[55px] pb-[80px] md:pb-0">
            <StatsTopBar 
                onToggle={handleTabToggle}
                activeTab={activeTab}
            />
            <div className='w-full flex flex-col items-center'>
                <div className='flex flex-col items-center pt-14 md:pb-4 pb-[86px]'>
                    {graphView === 'chart' && (
                        <div className='border'>
                            <RouteChart 
                                distribution={filteredDistribution}
                                maxCount={filteredMaxCount}
                            />
                        </div>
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
                        <GradeRangeFilter 
                            fullGradeList={fullGradeList}
                            maxGrade={maxGrade}
                            minGrade={minGrade}
                            onMaxGradeChange={setMaxGrade}
                            onMinGradeChange={setMinGrade}
                            onClear={handleClearGrades}
                        />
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