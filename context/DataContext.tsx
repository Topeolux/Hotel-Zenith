import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import * as api from '../services/api';
import { Room, InventoryItem, Transaction, CanteenItem, Invoice, HousekeepingTask, RoomAssessment, TaskStatus, RoomStatus, Feedback, Booking } from '../types';

interface DataContextType {
    rooms: Room[];
    inventory: InventoryItem[];
    transactions: Transaction[];
    canteenItems: CanteenItem[];
    invoices: Invoice[];
    tasks: HousekeepingTask[];
    assessments: RoomAssessment[];
    feedback: Feedback[];
    bookings: Booking[];
    isLoading: boolean;
    error: string | null;
    refetchData: () => void;
    addInvoice: (invoice: Omit<Invoice, 'id'>) => Promise<void>;
    updateInvoiceStatus: (invoiceId: string, status: 'Paid' | 'Unpaid' | 'Overdue') => Promise<void>;
    addAssessment: (assessment: Omit<RoomAssessment, 'id'>) => Promise<void>;
    deleteRoom: (roomId: string) => Promise<void>;
    updateTaskStatus: (taskId: string, status: TaskStatus) => Promise<void>;
    updateRoomStatus: (roomId: string, status: RoomStatus) => Promise<void>;
    addFeedback: (feedback: Omit<Feedback, 'id'>) => Promise<void>;
    addRoom: (roomData: Omit<Room, 'id'>) => Promise<void>;
    updateRoom: (roomData: Room) => Promise<void>;
    addBooking: (booking: Omit<Booking, 'id'>) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [canteenItems, setCanteenItems] = useState<CanteenItem[]>([]);
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [tasks, setTasks] = useState<HousekeepingTask[]>([]);
    const [assessments, setAssessments] = useState<RoomAssessment[]>([]);
    const [feedback, setFeedback] = useState<Feedback[]>([]);
    const [bookings, setBookings] = useState<Booking[]>([]);
    
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        // Don't refetch if already loading
        if (isLoading && rooms.length > 0) return;

        setIsLoading(true);
        setError(null);
        try {
            const data = await api.getAllData();
            setRooms(data.rooms || []);
            setInventory(data.inventory || []);
            setTransactions(data.transactions || []);
            setCanteenItems(data.canteenItems || []);
            setInvoices(data.invoices || []);
            setTasks(data.tasks || []);
            setAssessments(data.assessments || []);
            setFeedback(data.feedback || []);
            setBookings(data.bookings || []);
        } catch (err: any) {
            setError(err.message || 'Failed to fetch data from Google Sheet. Please check the API URL and script deployment.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const addInvoice = async (invoice: Omit<Invoice, 'id'>) => {
        await api.addInvoice(invoice);
        fetchData(); // Refetch all data to get the latest state
    };
    
    const updateInvoiceStatus = async (invoiceId: string, status: 'Paid' | 'Unpaid' | 'Overdue') => {
        setInvoices(prev => prev.map(i => i.id === invoiceId ? { ...i, status } : i));
        await api.updateInvoiceStatus(invoiceId, status);
        // Optionally refetch for consistency, but optimistic update is faster
        // fetchData(); 
    };

    const addAssessment = async (assessment: Omit<RoomAssessment, 'id'>) => {
        await api.addAssessment(assessment);
        fetchData();
    };

    const deleteRoom = async (roomId: string) => {
        setRooms(prev => prev.filter(r => r.id !== roomId));
        await api.deleteRoom(roomId);
        // Refetch can be good here to ensure sync after delete
        // fetchData();
    };

    const updateTaskStatus = async (taskId: string, status: TaskStatus) => {
        setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status } : t));
        await api.updateTaskStatus(taskId, status);
    };

    const updateRoomStatus = async (roomId: string, status: RoomStatus) => {
        setRooms(prev => prev.map(r => r.id === roomId ? { ...r, status } : r));
        await api.updateRoomStatus(roomId, status);
    };

    const addFeedback = async (feedbackData: Omit<Feedback, 'id'>) => {
        await api.addFeedback(feedbackData);
        fetchData(); // Refetch all data to get the latest state
    };

    const addRoom = async (roomData: Omit<Room, 'id'>) => {
        await api.addRoom(roomData);
        fetchData(); // Refetch to get new room with ID from backend
    };

    const updateRoom = async (roomData: Room) => {
        // Optimistic update
        setRooms(prev => prev.map(r => r.id === roomData.id ? roomData : r));
        try {
            await api.updateRoom(roomData);
        } catch (error) {
            // Revert on error
            console.error("Failed to update room, reverting.", error);
            (window as any).Swal.fire('Error!', 'Could not update the room.', 'error');
            fetchData();
        }
    };

    const addBooking = async (booking: Omit<Booking, 'id'>) => {
        await api.addBooking(booking);
        fetchData(); // Refetch all data to get the new booking with its ID
    };

    return (
        <DataContext.Provider value={{
            rooms,
            inventory,
            transactions,
            canteenItems,
            invoices,
            tasks,
            assessments,
            feedback,
            bookings,
            isLoading,
            error,
            refetchData: fetchData,
            addInvoice,
            updateInvoiceStatus,
            addAssessment,
            deleteRoom,
            updateTaskStatus,
            updateRoomStatus,
            addFeedback,
            addRoom,
            updateRoom,
            addBooking,
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = (): DataContextType => {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
};