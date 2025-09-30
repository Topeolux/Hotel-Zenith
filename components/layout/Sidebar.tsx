

import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { AppViews, NAV_ITEMS, HOTEL_CONFIG } from '../../constants';

interface SidebarProps {
    currentView: AppViews;
    setCurrentView: (view: AppViews) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <nav className="flex flex-col w-64 bg-gray-800 text-white shadow-lg">
            <div className="flex items-center justify-center p-4 border-b border-gray-700">
                <img src={HOTEL_CONFIG.logoUrl} alt="Hotel Logo" className="h-10 w-10 mr-3"/>
                <h1 className="text-xl font-bold tracking-wider">ZENITH</h1>
            </div>
            <ul className="flex-1 mt-4">
                {NAV_ITEMS.filter(item => item.allowedRoles.includes(user.role)).map((item) => (
                    <li key={item.view}>
                        <a
                            href="#"
                            onClick={(e) => {
                                e.preventDefault();
                                setCurrentView(item.view);
                            }}
                            className={`flex items-center px-6 py-3 my-1 transition-colors duration-200 ease-in-out ${
                                currentView === item.view
                                    ? 'bg-indigo-600 text-white'
                                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                            }`}
                        >
                            <item.icon />
                            <span className="mx-4 font-medium">{item.label}</span>
                        </a>
                    </li>
                ))}
            </ul>
            <div className="p-4 border-t border-gray-700 text-center text-xs text-gray-400">
                <p>&copy; 2023 Zenith Hotel Suite</p>
                <p>All Rights Reserved</p>
            </div>
        </nav>
    );
};

export default Sidebar;