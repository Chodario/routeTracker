import './RouteChart.css'
import { useWindowWidth } from '../../hooks/useWindowWidth';
import { useWindowHeight } from '../../hooks/useWindowHeight';


interface GradeStats {
    [grade: string]: {
        total: number;
        onsight: number;
        flash: number;
        redpoint: number;
    };
}

interface RouteChartProps {
    distribution: GradeStats;
    maxCount: number;
}

function RouteChart({ distribution, maxCount }: RouteChartProps) {

    const windowWidth = useWindowWidth();
    const windowHeight = useWindowHeight();

    const graphWidth = windowWidth <= 640 ? 350 
                 : windowWidth <= 1024 ? 450 
                 : windowWidth <= 1280 ? 650 
                 : windowWidth <= 1580 ? 850 
                 : 1000

    const graphHeight = windowHeight <= 700 ? 300 : 400

    return(
        <div className={`flex items-end justify-center ${graphHeight === 300 ? 'h-[350px]' : 'h-[450px]'} w-full`}>
            <div className='flex items-end justify-center'>
                {Object.keys(distribution).map((grade) => {
                    const data = distribution[grade];
                    const gradeCount = Object.keys(distribution).length;
                    return(
                        <div className='flex flex-col justify-end items-center'>
                            <div 
                                className='text-xs font-medium text-center mb-1 mt-auto text-gray-500'
                                style={{'width': `${(graphWidth/gradeCount)}px`} as React.CSSProperties}
                            >{data.total}</div>
                            <div 
                                key={grade + 'onsight'}
                                style={{ 
                                    '--target-height': `${(data.onsight as number) * graphHeight/maxCount}px`,
                                    'width': `${graphWidth/gradeCount}px`,
                                } as React.CSSProperties}
                                className='grade-count-chart shadow-[0_4px_12px_-1px_rgba(0,0,0,0.25)] bg-gray-700 rounded-t-[10px]'    
                            ></div>
                            <div 
                                key={grade + 'flash'}
                                style={{
                                    '--target-height': `${(data.flash as number) * graphHeight/maxCount}px`,
                                    'width': `${graphWidth/gradeCount}px`,
                                } as React.CSSProperties}
                                className={`grade-count-chart shadow-[0_4px_12px_-1px_rgba(0,0,0,0.25)] bg-orange-500 ${data.onsight > 0 ? '' : 'rounded-t-[10px]'}`}
                            ></div>
                            <div 
                                key={grade + 'redpoint'}
                                style={{
                                    '--target-height': `${(data.redpoint as number) * graphHeight/maxCount}px`,
                                    'width': `${graphWidth/gradeCount}px`,
                                } as React.CSSProperties}
                                className={`grade-count-chart shadow-[0_4px_12px_-1px_rgba(0,0,0,0.25)] bg-blue-600 ${data.flash > 0 ? '' : (data.onsight > 0 ? '' : 'rounded-t-[10px]')}`}    
                            ></div>
                            <div 
                                className='bg-gray-800 h-1'
                                style={{'width': `${1.25*graphWidth/gradeCount}px`} as React.CSSProperties}
                            ></div>
                            <div 
                                key={grade}
                                className='text-[10px] rotate-315 sm:text-[12px] sm:rotate-315 lg:text-[14px] lg:rotate-0 text-center mt-1 text-gray-500'
                                style={{'width': `${graphWidth/gradeCount}px`} as React.CSSProperties}
                            >{grade}</div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default RouteChart;