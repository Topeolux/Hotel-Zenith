import React, { useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { LogoutIcon, BellIcon, ClipboardAlertIcon } from '../../constants';
import { TaskStatus, UserRole } from '../../types';

const Header: React.FC = () => {
    const { user, logout } = useAuth();
    const { inventory, tasks } = useData();

    const lowStockItemsCount = useMemo(() => inventory.filter(i => i.quantity < i.reorderLevel).length, [inventory]);

    const overdueTasksCount = useMemo(() => {
        const now = new Date();
        return tasks.filter(task =>
            task.status !== TaskStatus.DONE && new Date(task.dueDate) < now
        ).length;
    }, [tasks]);

    const canViewTaskAlerts = user && [UserRole.ADMIN, UserRole.MANAGER].includes(user.role);

    if (!user) return null;

    return (
        <header className="flex items-center justify-between p-4 bg-white border-b border-gray-200 shadow-sm">
            <div>
                <h1 className="text-xl font-semibold text-gray-800">Welcome, {user.username}</h1>
                <p className="text-sm text-gray-500">Role: {user.role}</p>
            </div>
            <div className="flex items-center space-x-6">
                 {canViewTaskAlerts && overdueTasksCount > 0 && (
                    <div className="relative group cursor-pointer">
                        <ClipboardAlertIcon />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
                        </span>
                        <div className="absolute top-full right-0 mt-2 w-max bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {overdueTasksCount} task(s) are overdue!
                        </div>
                    </div>
                )}
                {lowStockItemsCount > 0 && (
                    <div className="relative group cursor-pointer">
                        <BellIcon />
                        <span className="absolute -top-1 -right-1 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <div className="absolute top-full right-0 mt-2 w-max bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {lowStockItemsCount} item(s) are low on stock!
                        </div>
                    </div>
                )}
                <img
                    className="w-12 h-12 rounded-full object-cover border-2 border-indigo-400"
                    src={user.avatar}
                    alt={user.username}
                />
                <button
                    onClick={logout}
                    className="flex items-center px-4 py-2 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-lg hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                >
                    <LogoutIcon />
                    <span className="ml-2">Logout</span>
                </button>
            </div>
        </header>
    );
};

export default Header;