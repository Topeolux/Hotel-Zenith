import React from 'react';
import { AppViews, HOTEL_CONFIG } from '../../constants';
import { UserRole } from '../../types';
import StatCard from './StatCard';
import OccupancyChart from './OccupancyChart';
import RevenueChart from './RevenueChart';
import RecentActivityTable from './RecentActivityTable';
import { RoomStatus } from '../../types';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

interface DashboardProps {
    setView: (view: AppViews) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setView }) => {
    const { user } = useAuth();
    const { rooms, transactions, inventory } = useData();

    const availableRooms = rooms.filter(r => r.status === RoomStatus.AVAILABLE).length;
    const occupiedRooms = rooms.filter(r => r.status === RoomStatus.OCCUPIED).length;
    const totalRooms = rooms.length;
    const occupancyRate = totalRooms > 0 ? (occupiedRooms / totalRooms * 100).toFixed(1) : 0;
    
    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const lowStockItems = inventory.filter(i => i.quantity < i.reorderLevel).length;

    const canViewFinancials = user && [UserRole.ADMIN, UserRole.MANAGER].includes(user.role);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Available Rooms" value={availableRooms.toString()} description={`${totalRooms} total rooms`} />
                <StatCard title="Occupancy Rate" value={`${occupancyRate}%`} description={`${occupiedRooms} rooms occupied`} />
                {canViewFinancials && (
                    <>
                        <StatCard title="Total Income (Today)" value={`${HOTEL_CONFIG.currencySymbol}${totalIncome.toLocaleString()}`} description="Based on recent transactions" />
                        <StatCard title="Low Stock Items" value={lowStockItems.toString()} description="Items needing reorder" />
                    </>
                )}
            </div>

            {/* Charts */}
            <div className={`grid grid-cols-1 ${canViewFinancials ? 'lg:grid-cols-2' : ''} gap-6`}>
                <div className="p-6 bg-white rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Room Occupancy</h2>
                    <OccupancyChart data={rooms} />
                </div>
                {canViewFinancials && (
                    <div className="p-6 bg-white rounded-lg shadow-md">
                        <h2 className="text-xl font-semibold mb-4">Financial Overview</h2>
                         <RevenueChart data={transactions} />
                    </div>
                )}
            </div>
            
            {/* Recent Activity */}
            <div className="p-6 bg-white rounded-lg shadow-md">
                 <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
                 <RecentActivityTable />
            </div>
        </div>
    );
};

export default Dashboard;