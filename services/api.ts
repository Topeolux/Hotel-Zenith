import { GOOGLE_SCRIPT_URL } from '../constants';
import { Invoice, RoomAssessment, TaskStatus, RoomStatus, User, Feedback, Room, Booking } from '../types';

// Helper function to handle fetch requests
async function fetchFromApi(action: string, method: 'GET' | 'POST' = 'GET', body: object | null = null) {
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE')) {
        console.error("Google Apps Script URL is not configured in constants.ts");
        throw new Error("API URL not configured. Please update constants.ts with your deployed Google Apps Script URL.");
    }

    const options: RequestInit = {
        method,
        headers: {},
        mode: 'cors', // Important for cross-origin requests to Google Scripts
        redirect: 'follow', // Google Scripts often redirect, so this is necessary
    };
    
    let url = `${GOOGLE_SCRIPT_URL}?action=${action}`;

    if (method === 'POST' && body) {
        // For Google Apps Script, the body needs to be stringified.
        options.body = JSON.stringify(body);
        // The Content-Type header must be 'text/plain' for this method to work with doPost and JSON.parse
        options.headers = {
            'Content-Type': 'text/plain;charset=utf-8',
        };
    }

    try {
        const response = await fetch(url, options);
        if (!response.ok) {
             const errorText = await response.text();
             try {
                // Try parsing as JSON for structured errors from our script
                const errorJson = JSON.parse(errorText);
                throw new Error(errorJson.message || `API call failed with status: ${response.status}`);
             } catch (e) {
                // Fallback for non-JSON errors
                throw new Error(errorText || `API call failed with status: ${response.status}`);
             }
        }

        const data = await response.json();
        if(data.status === 'error') {
            throw new Error(data.message);
        }
        return data.data;

    } catch (error) {
        console.error(`Error during action '${action}':`, error);
        throw error;
    }
}

// --- User Management ---
export const loginUser = (username: string, password: string): Promise<User> => fetchFromApi('login', 'POST', { username, password });
export const changePassword = (username: string, newPassword: string) => fetchFromApi('changePassword', 'POST', { payload: { username, newPassword } });


// --- Data Functions ---
export const getAllData = () => fetchFromApi('getAllData');
export const addInvoice = (invoice: Omit<Invoice, 'id'>) => fetchFromApi('addInvoice', 'POST', { payload: invoice });
export const updateInvoiceStatus = (invoiceId: string, status: 'Paid' | 'Unpaid' | 'Overdue') => fetchFromApi('updateInvoiceStatus', 'POST', { payload: { invoiceId, status } });
export const addAssessment = (assessment: Omit<RoomAssessment, 'id'>) => fetchFromApi('addAssessment', 'POST', { payload: assessment });
export const deleteRoom = (roomId: string) => fetchFromApi('deleteRoom', 'POST', { payload: { roomId } });
export const updateTaskStatus = (taskId: string, status: TaskStatus) => fetchFromApi('updateTaskStatus', 'POST', { payload: { taskId, status } });
export const updateRoomStatus = (roomId: string, status: RoomStatus) => fetchFromApi('updateRoomStatus', 'POST', { payload: { roomId, status } });
export const addFeedback = (feedback: Omit<Feedback, 'id'>) => fetchFromApi('addFeedback', 'POST', { payload: feedback });
export const addRoom = (roomData: Omit<Room, 'id'>) => fetchFromApi('addRoom', 'POST', { payload: roomData });
export const updateRoom = (roomData: Room) => fetchFromApi('updateRoom', 'POST', { payload: roomData });
export const addBooking = (booking: Omit<Booking, 'id'>) => fetchFromApi('addBooking', 'POST', { payload: booking });