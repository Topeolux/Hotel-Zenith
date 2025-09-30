import React, { useState, useCallback } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider, useData } from './context/DataContext';
import { AppViews } from './constants';
import { UserRole } from './types';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import RoomManagement from './components/rooms/RoomManagement';
import InventoryManagement from './components/inventory/InventoryManagement';
import FinanceDashboard from './components/finance/FinanceDashboard';
import CanteenManagement from './components/canteen/CanteenManagement';
import Reports from './components/reports/Reports';
import AdminPanel from './components/admin/AdminPanel';
import ClientRoomView from './components/rooms/ClientRoomView';
import GuestFeedback from './components/feedback/GuestFeedback';

const LoadingSpinner: React.FC<{ fullScreen?: boolean }> = ({ fullScreen = false }) => {
    const wrapperClass = fullScreen
        ? "fixed inset-0 bg-gray-100 bg-opacity-75 flex items-center justify-center z-50"
        : "flex items-center justify-center p-8";

    return (
        <div className={wrapperClass}>
            <div className="flex flex-col items-center">
                <svg className="animate-spin h-10 w-10 text-indigo-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="mt-4 text-lg text-gray-700">Loading Hotel Data...</p>
            </div>
        </div>
    );
};


const App: React.FC = () => {
    return (
        <AuthProvider>
            <DataProvider>
                <MainApp />
            </DataProvider>
        </AuthProvider>
    );
};

const MainApp: React.FC = () => {
    const { user } = useAuth();
    const { isLoading, error } = useData();
    const [currentView, setCurrentView] = useState<AppViews>(AppViews.DASHBOARD);

    const renderView = useCallback(() => {
        switch (currentView) {
            case AppViews.DASHBOARD:
                return <Dashboard setView={setCurrentView} />;
            case AppViews.ROOMS:
                return user?.role === UserRole.CLIENT ? <ClientRoomView /> : <RoomManagement />;
            case AppViews.INVENTORY:
                return <InventoryManagement />;
            case AppViews.FINANCE:
                return <FinanceDashboard />;
            case AppViews.CANTEEN:
                return <CanteenManagement />;
            case AppViews.REPORTS:
                return <Reports />;
            case AppViews.SETTINGS:
                return <AdminPanel />;
            case AppViews.FEEDBACK:
                return <GuestFeedback />;
            default:
                return <Dashboard setView={setCurrentView} />;
        }
    }, [currentView, user]);

    if (!user) {
        return <LoginScreen />;
    }

    if (isLoading) {
        return <LoadingSpinner fullScreen />;
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-screen bg-red-50 text-red-800">
                <div className="text-center p-8 bg-white rounded-lg shadow-xl max-w-lg">
                    <h2 className="text-2xl font-bold mb-4">Failed to Load Application Data</h2>
                    <p className="bg-red-100 p-3 rounded-md">{error}</p>
                    <p className="mt-4 text-sm text-gray-600">
                        Please ensure the Google Apps Script URL is correctly configured in `constants.ts` and that the script is deployed and accessible.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen bg-gray-50 text-gray-800">
            <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Header />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6 lg:p-8">
                    {renderView()}
                </main>
            </div>
        </div>
    );
};

const LoginScreen: React.FC = () => {
    const { login } = useAuth();
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const success = await login(username, password);
        if (!success) {
            setError('Invalid username or password.');
        }
        setIsLoading(false);
    };

    return (
        <div className="flex items-center justify-center h-screen bg-gradient-to-br from-indigo-500 to-purple-600">
            <div className="w-full max-w-sm p-8 space-y-6 bg-white rounded-2xl shadow-2xl">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Zenith Hotel Suite</h1>
                    <p className="mt-2 text-sm text-gray-600">Please sign in to your account</p>
                </div>
                <form className="space-y-6" onSubmit={handleLogin}>
                    <div>
                        <label htmlFor="username-input" className="text-sm font-medium text-gray-700">
                            Username
                        </label>
                        <input
                            id="username-input"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="e.g., admin_user"
                            required
                            disabled={isLoading}
                        />
                    </div>
                    <div>
                        <label htmlFor="password-input" className="text-sm font-medium text-gray-700">
                            Password
                        </label>
                        <input
                            id="password-input"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                            placeholder="••••••••"
                            required
                            disabled={isLoading}
                        />
                    </div>

                    {error && (
                        <p className="text-sm text-red-600 bg-red-50 p-2 rounded-md text-center">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            'Login'
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default App;