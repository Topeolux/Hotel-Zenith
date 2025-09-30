
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Room, RoomStatus } from '../../types';

interface OccupancyChartProps {
    data: Room[];
}

const OccupancyChart: React.FC<OccupancyChartProps> = ({ data }) => {
    const statusCounts = data.reduce((acc, room) => {
        acc[room.status] = (acc[room.status] || 0) + 1;
        return acc;
    }, {} as Record<RoomStatus, number>);

    const chartData = Object.entries(statusCounts).map(([name, value]) => ({
        name,
        count: value,
    }));

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#8884d8" name="Number of Rooms" />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default OccupancyChart;
