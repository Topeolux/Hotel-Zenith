import React, { useMemo } from 'react';
import { TaskStatus, TaskPriority, HousekeepingTask } from '../../types';
import { useData } from '../../context/DataContext';

enum Urgency {
    OVERDUE,
    DUE_SOON,
    NORMAL,
    DONE,
}

const getTaskUrgency = (task: HousekeepingTask): Urgency => {
    if (task.status === TaskStatus.DONE) return Urgency.DONE;
    if (!task.dueDate) return Urgency.NORMAL;

    const now = new Date();
    const dueDate = new Date(task.dueDate);
    // Set hours to 0 to compare dates only, avoiding timezone issues
    now.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);

    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return Urgency.OVERDUE;
    if (diffDays === 0) return Urgency.DUE_SOON;
    return Urgency.NORMAL;
};

const getUrgencyRowStyle = (urgency: Urgency): string => {
    switch (urgency) {
        case Urgency.OVERDUE: return 'bg-red-50 hover:bg-red-100';
        case Urgency.DUE_SOON: return 'bg-yellow-50 hover:bg-yellow-100';
        case Urgency.DONE: return 'bg-green-50 hover:bg-green-100 opacity-70';
        default: return 'hover:bg-gray-50';
    }
};

const getUrgencyTextAndStyle = (urgency: Urgency): { text: string; className: string } => {
    switch (urgency) {
        case Urgency.OVERDUE: return { text: 'Overdue', className: 'text-red-600 font-semibold' };
        case Urgency.DUE_SOON: return { text: 'Due today', className: 'text-yellow-600 font-semibold' };
        case Urgency.DONE: return { text: 'Completed', className: 'text-gray-500' };
        default: return { text: '', className: '' };
    }
};


const HousekeepingTasks: React.FC = () => {
    const { tasks, updateTaskStatus } = useData();

    const sortedTasks = useMemo(() => {
        return [...tasks].sort((a, b) => getTaskUrgency(a) - getTaskUrgency(b));
    }, [tasks]);

    const getPriorityColor = (priority: TaskPriority) => {
        switch (priority) {
            case TaskPriority.HIGH: return 'bg-red-100 text-red-800';
            case TaskPriority.MEDIUM: return 'bg-yellow-100 text-yellow-800';
            case TaskPriority.LOW: return 'bg-blue-100 text-blue-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };
    
    const getStatusColor = (status: TaskStatus) => {
        switch (status) {
            case TaskStatus.TODO: return 'bg-gray-200 text-gray-800';
            case TaskStatus.IN_PROGRESS: return 'bg-indigo-200 text-indigo-800';
            case TaskStatus.DONE: return 'bg-green-200 text-green-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-white p-4 rounded-lg shadow-md mt-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Housekeeping Tasks</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room No.</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Task</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                        {sortedTasks.map(task => {
                            const urgency = getTaskUrgency(task);
                            const { text: urgencyText, className: urgencyClassName } = getUrgencyTextAndStyle(urgency);
                            
                            return (
                                <tr key={task.id} className={getUrgencyRowStyle(urgency)}>
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{task.roomNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{task.description}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm text-gray-900">{task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'N/A'}</div>
                                        {urgencyText && <div className={`text-xs ${urgencyClassName}`}>{urgencyText}</div>}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(task.priority)}`}>
                                            {task.priority}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <select
                                            value={task.status}
                                            onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                                            className={`p-1 border rounded-md text-xs ${getStatusColor(task.status)} border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                                        >
                                            {Object.values(TaskStatus).map(status => (
                                                <option key={status} value={status}>{status}</option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default HousekeepingTasks;