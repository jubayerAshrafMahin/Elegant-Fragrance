import React, { use } from 'react';
import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

const Sells = ({sellsDataPromise}) => {

    const sellsData = use(sellsDataPromise);
    
    // 💡 It's a good practice to render nothing if data hasn't loaded or is empty
    if (!sellsData || sellsData.length === 0) {
        return <div className="text-center py-10">Loading chart data...</div>;
    }

    return (
        // Added padding to the container for better spacing
        <div className='max-w-7xl mx-auto py-10'>
            <h2 className='text-2xl font-semibold mb-6 text-center text-gray-700'>Monthly Profit Analysis</h2>
            
            {/* 🚨 SOLUTION: Use a ResponsiveContainer to manage chart dimensions */}
            <div style={{ width: '100%', height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart 
                        data={sellsData}
                        margin={{
                            top: 20,
                            right: 40, // Increased right margin for better line visibility
                            bottom: 5,
                            left: 0,
                        }}
                    >
                        <CartesianGrid stroke="#eee" strokeDasharray="5 5" />
                        <XAxis dataKey="month" padding={{ left: 20, right: 20 }} />
                        <YAxis 
                            width={80} // Explicit width for YAxis to prevent clipping
                            label={{ 
                                value: 'Profit (USD)', 
                                position: 'insideLeft', 
                                angle: -90, 
                                fill: '#666'
                            }} 
                            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`} // Formatting Y-axis for readability
                        />
                        <Tooltip 
                            formatter={(value) => [`$${value.toLocaleString()}`, 'Profit']} 
                        />
                        <Legend align="center" verticalAlign="bottom" height={36} />
                        <Line type="monotone" dataKey="profitIn2022" stroke="#6b21a8" strokeWidth={2} name="2022 Profit" />
                        <Line type="monotone" dataKey="profitIn2023" stroke="#ef4444" strokeWidth={2} name="2023 Profit" />
                        <Line type="monotone" dataKey="profitIn2024" stroke="#3b82f6" strokeWidth={2} name="2024 Profit" />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default Sells;