import React from 'react';
import { RoomStatus } from '../../types';

interface RoomCalendarProps {
    bookings: { date: string; status: RoomStatus }[];
    currentDate: Date;
    setCurrentDate: (date: Date) => void;
}

const RoomCalendar: React.FC<RoomCalendarProps> = ({ bookings, currentDate, setCurrentDate }) => {
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const getStatusForDate = (day: number) => {
        const dateStr = new Date(year, month, day).toISOString().split('T')[0];
        const booking = bookings.find(b => b.date === dateStr);
        return booking ? booking.status : RoomStatus.AVAILABLE;
    };

    const getStatusColor = (status: RoomStatus) => {
        switch (status) {
            case RoomStatus.AVAILABLE: return 'bg-green-200 text-green-800';
            case RoomStatus.OCCUPIED: return 'bg-red-200 text-red-800';
            case RoomStatus.MAINTENANCE: return 'bg-yellow-200 text-yellow-800';
            case RoomStatus.DIRTY: return 'bg-purple-200 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const handlePrevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
    const handleNextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

    return (
        <div className="mt-4">
            <div className="flex justify-between items-center mb-4">
                <button onClick={handlePrevMonth} className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors">&lt; Prev</button>
                <h3 className="text-xl font-semibold">{monthNames[month]} {year}</h3>
                <button onClick={handleNextMonth} className="px-3 py-1 bg-gray-200 rounded-md hover:bg-gray-300 transition-colors">Next &gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center">
                {daysOfWeek.map(day => <div key={day} className="font-bold text-gray-600 py-2">{day}</div>)}
                {Array.from({ length: firstDayOfMonth }).map((_, i) => <div key={`empty-${i}`}></div>)}
                {Array.from({ length: daysInMonth }).map((_, day) => {
                    const status = getStatusForDate(day + 1);
                    return (
                        <div key={day} className={`p-2 rounded-md ${getStatusColor(status)} transition-colors`}>
                            {day + 1}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RoomCalendar;
