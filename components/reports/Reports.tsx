import React, { useState, useCallback, useMemo } from 'react';
import { generateReportSummary } from '../../services/geminiService';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';
import { UserRole, Feedback } from '../../types';

// A simple markdown parser to display the AI summary
const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const renderContent = () => {
        return content
            .split('\n')
            .map((line, index) => {
                if (line.startsWith('### ')) return <h3 key={index} className="text-lg font-semibold mt-2">{line.substring(4)}</h3>;
                if (line.startsWith('## ')) return <h2 key={index} className="text-xl font-bold mt-3">{line.substring(3)}</h2>;
                if (line.startsWith('# ')) return <h1 key={index} className="text-2xl font-extrabold mt-4">{line.substring(2)}</h1>;
                if (line.startsWith('* ')) return <li key={index} className="ml-6 list-disc">{line.substring(2)}</li>;
                if (line.trim() === '') return <br key={index} />;
                return <p key={index} className="my-1">{line}</p>;
            });
    };
    return <div className="prose max-w-none">{renderContent()}</div>;
};

const FeedbackReport: React.FC<{ feedback: Feedback[] }> = ({ feedback }) => {
    const sortedFeedback = useMemo(() => {
        return [...feedback].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [feedback]);

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }, (_, i) => (
            <svg key={i} className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.366 2.445a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.366-2.445a1 1 0 00-1.175 0l-3.366 2.445c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.074 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
            </svg>
        ));
    };

    if (sortedFeedback.length === 0) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md col-span-1 lg:col-span-2">
                <h2 className="text-xl font-semibold mb-2">Guest Feedback</h2>
                <p className="text-gray-500">No feedback has been submitted yet.</p>
            </div>
        );
    }
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-md col-span-1 lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Guest Feedback</h2>
            <div className="space-y-4 max-h-[400px] overflow-y-auto">
                {sortedFeedback.map(item => (
                    <div key={item.id} className="p-4 border rounded-lg bg-gray-50">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-bold text-lg">{item.guestName}</p>
                                <p className="text-sm text-gray-500">{new Date(item.date).toLocaleDateString()}</p>
                            </div>
                            <div className="flex items-center">
                                {renderStars(item.rating)}
                            </div>
                        </div>
                         <p className="mt-2 text-gray-700 italic">"{item.comments}"</p>
                         <span className="mt-2 inline-block bg-indigo-100 text-indigo-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                            {item.category}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Reports: React.FC = () => {
    const { user } = useAuth();
    const { rooms, inventory, transactions, feedback } = useData();
    const [summary, setSummary] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateSummary = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setSummary('');
        try {
            const result = await generateReportSummary(rooms, inventory, transactions);
            setSummary(result);
        } catch (err) {
            setError('Failed to generate summary.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [rooms, inventory, transactions]);
    
    const canViewFeedback = user && [UserRole.ADMIN, UserRole.MANAGER].includes(user.role);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Reports</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Standard Reports</h2>
                    <ul className="space-y-3">
                        <li className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                            <span>Occupancy Report</span>
                            <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200">Download</button>
                        </li>
                        <li className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                            <span>Financial Summary</span>
                            <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200">Download</button>
                        </li>
                        <li className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                            <span>Inventory Stock Report</span>
                            <button className="px-3 py-1 text-sm bg-indigo-100 text-indigo-700 rounded-md hover:bg-indigo-200">Download</button>
                        </li>
                    </ul>
                </div>

                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">AI-Powered Summary</h2>
                    <p className="text-gray-600 mb-4">Use Gemini to generate an intelligent summary of the current hotel status based on all available data.</p>
                    <button
                        onClick={handleGenerateSummary}
                        disabled={isLoading}
                        className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 flex items-center justify-center shadow"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Generating...
                            </>
                        ) : 'Generate AI Summary'}
                    </button>
                    {error && <p className="mt-4 text-red-500">{error}</p>}
                    {summary && (
                         <div className="mt-4 p-4 bg-gray-50 rounded-md border border-gray-200 h-64 overflow-y-auto">
                           <MarkdownRenderer content={summary} />
                        </div>
                    )}
                </div>

                {canViewFeedback && <FeedbackReport feedback={feedback} />}
            </div>
        </div>
    );
};

export default Reports;