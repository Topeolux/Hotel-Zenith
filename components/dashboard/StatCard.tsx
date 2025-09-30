
import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    description: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, description }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border-l-4 border-indigo-500">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
            <p className="text-xs text-gray-400 mt-1">{description}</p>
        </div>
    );
};

export default StatCard;
