
import React from 'react';

const mockActivities = [
    { id: 1, type: 'Check-in', details: 'John Doe, Room 102', time: '10 minutes ago' },
    { id: 2, type: 'Check-out', details: 'Jane Smith, Room 301', time: '1 hour ago' },
    { id: 3, type: 'Booking', details: 'New booking for Deluxe Room', time: '2 hours ago' },
    { id: 4, type: 'Maintenance', details: 'Room 201 reported AC issue', time: '3 hours ago' },
];

const RecentActivityTable: React.FC = () => {
    const getBadgeColor = (type: string) => {
        switch (type) {
            case 'Check-in': return 'bg-green-100 text-green-800';
            case 'Check-out': return 'bg-red-100 text-red-800';
            case 'Booking': return 'bg-blue-100 text-blue-800';
            case 'Maintenance': return 'bg-yellow-100 text-yellow-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Details</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {mockActivities.map(activity => (
                        <tr key={activity.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getBadgeColor(activity.type)}`}>
                                    {activity.type}
                                </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{activity.details}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{activity.time}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default RecentActivityTable;
