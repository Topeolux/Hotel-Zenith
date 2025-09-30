// FIX: Removed import of UserRole from './constants' to resolve a circular dependency and symbol redeclaration error.
// This file is the source of truth for the UserRole enum.

export enum UserRole {
    ADMIN = 'Admin',
    MANAGER = 'Manager',
    RECEPTIONIST = 'Receptionist',
    HOUSEKEEPING = 'Housekeeping',
    CLIENT = 'Client',
}

export interface User {
    id: number;
    username: string;
    role: UserRole;
    avatar: string;
    password?: string;
}

export enum RoomStatus {
    AVAILABLE = 'Available',
    OCCUPIED = 'Occupied',
    MAINTENANCE = 'Maintenance',
    DIRTY = 'Dirty',
}

export enum RoomCategory {
    STANDARD = 'Standard',
    DELUXE = 'Deluxe',
    SUITE = 'Suite',
    PRESIDENTIAL = 'Presidential',
}

export interface Room {
    id: string;
    roomNumber: string;
    category: RoomCategory;
    status: RoomStatus;
    pricePerNight: number;
    amenities: string[];
    imageUrl: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    category: string;

    quantity: number;
    unit: string;
    reorderLevel: number;
}

export interface Transaction {
    id: string;
    date: string;
    description: string;
    amount: number;
    type: 'income' | 'expense';
}

export interface CanteenItem {
    id:string;
    name: string;
    category: 'Food' | 'Beverage';
    price: number;
    stock: number;
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    guestName: string;
    roomNumber: string;
    issueDate: string;
    dueDate: string;
    items: {
        description: string;
        amount: number;
    }[];
    totalAmount: number;
    status: 'Paid' | 'Unpaid' | 'Overdue';
}

export enum TaskStatus {
    TODO = 'To Do',
    IN_PROGRESS = 'In Progress',
    DONE = 'Done',
}

export enum TaskPriority {
    HIGH = 'High',
    MEDIUM = 'Medium',
    LOW = 'Low',
}

export interface HousekeepingTask {
    id: string;
    roomId: string;
    roomNumber: string;
    description: string;
    priority: TaskPriority;
    status: TaskStatus;
    dueDate: string;
}

export interface Feedback {
    id: string;
    guestName: string;
    rating: number; // 1-5
    category: 'General' | 'Cleanliness' | 'Staff' | 'Amenities';
    comments: string;
    date: string;
}

export enum AssessmentIssue {
    PLUMBING = 'Plumbing',
    ELECTRICAL = 'Electrical',
    FURNITURE_DAMAGE = 'Furniture Damage',
    APPLIANCE_MALFUNCTION = 'Appliance Malfunction',
    STAINS = 'Stains (Carpet/Upholstery)',
    PAINT_WALLPAPER = 'Paint/Wallpaper Issue',
    OTHER = 'Other',
}

export interface RoomAssessment {
    id: string;
    roomId: string;
    roomNumber: string;
    assessedBy: string;
    date: string;
    issues: AssessmentIssue[];
    description: string;
    photoBase64: string | null;
}

export interface Booking {
    id: string;
    roomId: string;
    guestName: string;
    checkIn: string; // YYYY-MM-DD
    checkOut: string; // YYYY-MM-DD
}