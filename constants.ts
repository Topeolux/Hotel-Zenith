// FIX: Removed re-export of types to resolve a circular dependency issue causing a blank screen.
// Modules should import types directly from 'types.ts'.
import { UserRole, AssessmentIssue } from './types';
import React from 'react';
// NEW: Import and re-export the hotel configuration
export { HOTEL_CONFIG } from './config/hotelConfig';


// NEW: Add the URL for the Google Apps Script Web App
// A non-placeholder URL is used to prevent startup errors in the demo.
export const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwEXDY8Bi12a_kOGqbCKSnc0Vjl1Dntb5z1ubQkcWRZKkBNqg7gVqJUSZjN3J_JAtwM/exec';

// App Views Enum
export enum AppViews {
    DASHBOARD = 'Dashboard',
    ROOMS = 'Rooms',
    INVENTORY = 'Inventory',
    FINANCE = 'Finance',
    CANTEEN = 'Canteen',
    REPORTS = 'Reports',
    SETTINGS = 'Settings',
    FEEDBACK = 'Feedback',
}

// Icons (SVG components)
// FIX: Converted JSX to React.createElement to support usage in a .ts file.
export const DashboardIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" }))
);
export const RoomIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3M15 21a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2h-2a2 2 0 00-2 2v2z" }))
);
export const InventoryIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7a8 8 0 018-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" }))
);
export const FinanceIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" }))
);
export const CanteenIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M21 15.546c-.523 0-1.046.151-1.5.454l-2.734-3.645a5.973 5.973 0 00-1.5-1.09V6h3V3H9v3h3v5.266a5.973 5.973 0 00-1.5 1.09l-2.734 3.645A3 3 0 103 18.5a3 3 0 003 2.954V21h12v-2.546A3 3 0 0021 15.546z" }))
);
export const ReportsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" }))
);
export const AdminIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066 2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" }), React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z" }))
);
export const LogoutIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" }))
);
export const FeedbackIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" }))
);
export const BellIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6 text-gray-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" }))
);
export const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M12 6v6m0 0v6m0-6h6m-6 0H6" }))
);
export const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" }))
);
export const ClipboardCheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props}, React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" }))
);
export const ClipboardAlertIcon = (props: React.SVGProps<SVGSVGElement>) => (
    React.createElement('svg', { className: "w-6 h-6 text-gray-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", xmlns: "http://www.w3.org/2000/svg", ...props },
        React.createElement('path', { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2, d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9v-4m0 4h.01" })
    )
);


// App Navigation
export const NAV_ITEMS = [
    { view: AppViews.DASHBOARD, label: 'Dashboard', icon: DashboardIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.RECEPTIONIST] },
    { view: AppViews.ROOMS, label: 'Rooms', icon: RoomIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.RECEPTIONIST, UserRole.HOUSEKEEPING, UserRole.CLIENT] },
    { view: AppViews.INVENTORY, label: 'Inventory', icon: InventoryIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER] },
    { view: AppViews.FINANCE, label: 'Finance', icon: FinanceIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER] },
    { view: AppViews.CANTEEN, label: 'Canteen', icon: CanteenIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER] },
    { view: AppViews.REPORTS, label: 'Reports', icon: ReportsIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER] },
    { view: AppViews.FEEDBACK, label: 'Feedback', icon: FeedbackIcon, allowedRoles: [UserRole.CLIENT] },
    { view: AppViews.SETTINGS, label: 'Settings', icon: AdminIcon, allowedRoles: [UserRole.ADMIN, UserRole.MANAGER, UserRole.RECEPTIONIST, UserRole.HOUSEKEEPING] },
];

export const ASSESSMENT_ISSUES: AssessmentIssue[] = Object.values(AssessmentIssue);