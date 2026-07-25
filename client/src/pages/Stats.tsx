import { useState, useEffect, useMemo } from 'react';
import { sportGrades, boulderGrades, getGradeIndex } from '../utils/gradeUtils';
import { getUserRoutes } from '../services/routeApi';

import StatsTopBar from '../components/stats/StatsTopBar';
import RouteChart from '../components/stats/RouteChart';
import RoutePyramid from '../components/stats/RoutePyramid';
import GraphToggle from '../components/stats/GraphToggle';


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

    // Calculate max for bar scaling
    const maxCount = useMemo(() => {
        let max = 0;
        Object.values(gradeDistribution).forEach(data => {
            if (data.total > max) max = data.total;
        });
        return max || 1;
    }, [gradeDistribution]);



    return (
        <div className="w-full h-full bg-gray-50 pt-[55px] pb-[80px] md:pb-0">
            <StatsTopBar 
                onToggle={handleTabToggle}
                activeTab={activeTab}
            />
            <div className='w-full flex flex-col items-center'>
                <div className='flex flex-col items-center pt-14 md:pb-4 pb-[86px]'>
                    {graphView === 'chart' && (
                        <RouteChart 
                            distribution={gradeDistribution}
                            maxCount={maxCount}
                        />
                    )}
                    {graphView === 'pyramid' && (
                        <RoutePyramid 
                            distribution={gradeDistribution}
                            maxCount={maxCount}
                        />
                    )}
                    <GraphToggle 
                        graphView={graphView}
                        onToggle={handleGraphToggle}
                    />
                </div>
            </div>
        </div>
    )
}

export default Stats;