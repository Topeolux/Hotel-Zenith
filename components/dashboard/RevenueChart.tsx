import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Transaction } from '../../types';
import { HOTEL_CONFIG } from '../../constants';

interface RevenueChartProps {
    data: Transaction[];
}

const COLORS = ['#4F46E5', '#EF4444']; // Indigo for Income, Red for Expense

const RevenueChart: React.FC<RevenueChartProps> = ({ data }) => {
    const income = data.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const expense = Math.abs(data.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0));

    const chartData = [
        { name: 'Income', value: income },
        { name: 'Expense', value: expense },
    ];

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={110}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                        // FIX: The 'percent' property from recharts can be undefined if the total chart value is 0. Using a fallback to 0 prevents an error on the arithmetic operation.
                        label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `${HOTEL_CONFIG.currencySymbol}${value.toLocaleString()}`} />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default RevenueChart;