import React, { useState, useMemo, useEffect } from 'react';
import { ASSESSMENT_ISSUES, ClipboardCheckIcon, HOTEL_CONFIG } from '../../constants';
import { Room, RoomStatus, AssessmentIssue, RoomAssessment, UserRole, RoomCategory, Booking } from '../../types';
import HousekeepingTasks from './HousekeepingTasks';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import RoomCalendar from './RoomCalendar';

const placeholderImageBase64 = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMjAwIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZHRoPSIxMDAlIiBmaWxsPSIjZWNlZmVmIj48L3JlY3Q+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaGyPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJzYW5zLXNlcmlmIiBmb250LXNpemU=IjIwcHgiIGZpbGw9IiM5MDkwOTAiPlJvb20gUGhvdG88L3RleHQ+PC9zdmc+";

const RoomModal: React.FC<{
    room: Room | null;
    onClose: () => void;
    onSave: (roomData: Omit<Room, 'id'>) => Promise<void>;
}> = ({ room, onClose, onSave }) => {
    const [roomData, setRoomData] = useState<Omit<Room, 'id'>>({
        roomNumber: '',
        category: RoomCategory.STANDARD,
        pricePerNight: 0,
        amenities: [],
        imageUrl: '',
        status: RoomStatus.AVAILABLE,
    });
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (room) {
            setRoomData(room);
        } else {
            // Reset for new room
            setRoomData({
                roomNumber: '',
                category: RoomCategory.STANDARD,
                pricePerNight: 0,
                amenities: [],
                imageUrl: '',
                status: RoomStatus.AVAILABLE,
            });
        }
    }, [room]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === "amenities") {
            setRoomData(prev => ({ ...prev, [name]: value.split(',').map(s => s.trim()) }));
        } else if (name === "pricePerNight") {
            setRoomData(prev => ({ ...prev, [name]: parseFloat(value) || 0 }));
        } else {
            setRoomData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setRoomData(prev => ({ ...prev, imageUrl: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!roomData.roomNumber || !roomData.category || roomData.pricePerNight <= 0) {
            (window as any).Swal.fire('Validation Error', 'Please fill out Room Number, Category, and a valid Price.', 'error');
            return;
        }
        setIsLoading(true);
        try {
            await onSave(roomData);
        } catch (error) {
            (window as any).Swal.fire('Error', 'Could not save the room.', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl max-w-2xl w-full">
                <h2 className="text-2xl font-bold mb-4">{room ? `Edit Room ${room.roomNumber}` : 'Add New Room'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="roomNumber" className="block text-sm font-medium text-gray-700">Room Number</label>
                            <input type="text" name="roomNumber" value={roomData.roomNumber} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md" required />
                        </div>
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
                            <select name="category" value={roomData.category} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md">
                                {Object.values(RoomCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="pricePerNight" className="block text-sm font-medium text-gray-700">Price per Night</label>
                        <input type="number" name="pricePerNight" value={roomData.pricePerNight} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md" required />
                    </div>
                    <div>
                        <label htmlFor="amenities" className="block text-sm font-medium text-gray-700">Amenities (comma-separated)</label>
                        <textarea name="amenities" rows={3} value={roomData.amenities.join(', ')} onChange={handleChange} className="mt-1 block w-full p-2 border rounded-md"></textarea>
                    </div>
                    <div>
                        <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700">Room Image</label>
                        <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
                        <img src={roomData.imageUrl || placeholderImageBase64} alt="Room preview" className="mt-2 rounded-md max-h-40 w-full object-contain bg-gray-100" />
                    </div>
                    <div className="mt-6 flex justify-end space-x-4 border-t pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">Cancel</button>
                        <button type="submit" disabled={isLoading} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400">
                            {isLoading ? 'Saving...' : 'Save Room'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const BookingModal: React.FC<{
    room: Room;
    onClose: () => void;
    onConfirm: (details: { guestName: string, checkIn: string, checkOut: string }) => void;
}> = ({ room, onClose, onConfirm }) => {
    const today = new Date().toISOString().split('T')[0];
    const [guestName, setGuestName] = useState('');
    const [checkIn, setCheckIn] = useState(today);
    const [checkOut, setCheckOut] = useState('');

    const handleConfirm = () => {
        if (!guestName || !checkIn || !checkOut) {
            (window as any).Swal.fire('Error', 'Please fill in all fields.', 'error');
            return;
        }
        if (new Date(checkOut) <= new Date(checkIn)) {
            (window as any).Swal.fire('Error', 'Check-out date must be after the check-in date.', 'error');
            return;
        }
        onConfirm({ guestName, checkIn, checkOut });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl max-w-md w-full">
                <h2 className="text-2xl font-bold mb-4">Book Room: {room.roomNumber} ({room.category})</h2>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">Guest Name</label>
                        <input type="text" id="guestName" value={guestName} onChange={e => setGuestName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="checkIn" className="block text-sm font-medium text-gray-700">Check-in Date</label>
                        <input type="date" id="checkIn" value={checkIn} min={today} onChange={e => setCheckIn(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                    <div>
                        <label htmlFor="checkOut" className="block text-sm font-medium text-gray-700">Check-out Date</label>
                        <input type="date" id="checkOut" value={checkOut} min={checkIn || today} onChange={e => setCheckOut(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                    </div>
                </div>
                <div className="mt-6 flex justify-end space-x-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">Cancel</button>
                    <button onClick={handleConfirm} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Confirm Booking</button>
                </div>
            </div>
        </div>
    );
};


const RoomAssessmentModal: React.FC<{
    room: Room;
    onClose: () => void;
    onSave: (assessment: Omit<RoomAssessment, 'id'>) => void;
}> = ({ room, onClose, onSave }) => {
    const { user } = useAuth();
    const [issues, setIssues] = useState<AssessmentIssue[]>([]);
    const [description, setDescription] = useState('');
    const [photoBase64, setPhotoBase64] = useState<string | null>(null);

    const handleIssueToggle = (issue: AssessmentIssue) => {
        setIssues(prev =>
            prev.includes(issue) ? prev.filter(i => i !== issue) : [...prev, issue]
        );
    };

    const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = () => {
        if (issues.length === 0) {
            (window as any).Swal.fire('Validation Error', 'Please select at least one issue.', 'error');
            return;
        }
        onSave({
            roomId: room.id,
            roomNumber: room.roomNumber,
            assessedBy: user!.username,
            date: new Date().toISOString().split('T')[0],
            issues,
            description,
            photoBase64,
        });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl max-w-2xl w-full">
                <h2 className="text-2xl font-bold mb-4">Room Assessment: Room {room.roomNumber}</h2>
                <div className="space-y-4">
                    <div>
                        <label className="font-semibold">Identified Issues:</label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                            {ASSESSMENT_ISSUES.map(issue => (
                                <button
                                    key={issue}
                                    onClick={() => handleIssueToggle(issue)}
                                    className={`p-2 border rounded-md text-sm text-left ${
                                        issues.includes(issue) ? 'bg-indigo-600 text-white' : 'bg-gray-100 hover:bg-gray-200'
                                    }`}
                                >
                                    {issue}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="description" className="font-semibold">Description / Notes:</label>
                        <textarea
                            id="description"
                            rows={4}
                            value={description}
                            onChange={e => setDescription(e.target.value)}
                            className="w-full mt-1 p-2 border rounded-md"
                            placeholder="Add any extra details..."
                        ></textarea>
                    </div>
                    <div>
                        <label htmlFor="photo" className="font-semibold">Upload Photo (Optional):</label>
                        <input type="file" id="photo" accept="image/*" onChange={handlePhotoUpload} className="w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"/>
                        {photoBase64 && <img src={photoBase64} alt="Preview" className="mt-2 rounded-md max-h-40" />}
                    </div>
                </div>
                <div className="mt-6 flex justify-end space-x-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">Cancel</button>
                    <button onClick={handleSubmit} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save Assessment</button>
                </div>
            </div>
        </div>
    );
};

const RoomAssessmentHistory: React.FC<{ assessments: RoomAssessment[], onViewImage: (imageUrl: string) => void }> = ({ assessments, onViewImage }) => {
    if (assessments.length === 0) {
        return (
            <div className="bg-white p-4 rounded-lg shadow-md mt-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Room Assessment History</h2>
                <p className="text-gray-500">No assessments have been recorded yet.</p>
            </div>
        );
    }
    
    return (
        <div className="bg-white p-4 rounded-lg shadow-md mt-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Room Assessment History</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
                {assessments.map(assessment => (
                    <div key={assessment.id} className="p-4 border rounded-lg bg-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2">
                            <p className="font-bold text-lg">Room {assessment.roomNumber}</p>
                            <p className="text-sm text-gray-500">Assessed by {assessment.assessedBy} on {assessment.date}</p>
                            <div className="mt-2">
                                {assessment.issues.map(issue => (
                                    <span key={issue} className="inline-block bg-yellow-200 text-yellow-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
                                        {issue}
                                    </span>
                                ))}
                            </div>
                            <p className="mt-2 text-gray-700">{assessment.description}</p>
                        </div>
                        <div>
                            {assessment.photoBase64 && (
                                <div onClick={() => onViewImage(assessment.photoBase64!)} className="cursor-pointer group">
                                    <img src={assessment.photoBase64} alt={`Assessment for room ${assessment.roomNumber}`} className="rounded-md object-cover h-24 w-full group-hover:opacity-80 transition-opacity" />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const RoomDetailsModal: React.FC<{
    room: Room;
    bookings: Booking[];
    onClose: () => void;
}> = ({ room, bookings, onClose }) => {
    const roomBookings = useMemo(() => {
        return bookings
            .filter(b => b.roomId === room.id)
            .sort((a, b) => new Date(b.checkIn).getTime() - new Date(a.checkIn).getTime());
    }, [bookings, room.id]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl max-w-2xl w-full">
                <div className="flex justify-between items-start">
                    <h2 className="text-2xl font-bold mb-4">Room Details: {room.roomNumber}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 text-2xl font-bold">&times;</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <img src={room.imageUrl || placeholderImageBase64} alt={`Room ${room.roomNumber}`} className="w-full h-48 rounded-lg object-cover bg-gray-200" />
                        <p className="mt-2"><span className="font-semibold">Category:</span> {room.category}</p>
                        <p><span className="font-semibold">Status:</span> {room.status}</p>
                        <p><span className="font-semibold">Price:</span> {HOTEL_CONFIG.currencySymbol}{room.pricePerNight.toLocaleString()}/night</p>
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-2">Booking History</h3>
                        <div className="max-h-64 overflow-y-auto border rounded-lg">
                            {roomBookings.length > 0 ? (
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50 sticky top-0">
                                        <tr>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Guest</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Check-in</th>
                                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Check-out</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {roomBookings.map(booking => (
                                            <tr key={booking.id}>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm">{booking.guestName}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm">{booking.checkIn}</td>
                                                <td className="px-4 py-2 whitespace-nowrap text-sm">{booking.checkOut}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p className="p-4 text-center text-gray-500">No booking history for this room.</p>
                            )}
                        </div>
                    </div>
                </div>
                 <div className="mt-6 flex justify-end">
                    <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">Close</button>
                </div>
            </div>
        </div>
    );
};

const RoomManagement: React.FC = () => {
    const { user } = useAuth();
    const { rooms, assessments, addAssessment, deleteRoom, updateRoomStatus, addRoom, updateRoom, bookings, addBooking } = useData();
    const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);
    const [assessingRoom, setAssessingRoom] = useState<Room | null>(null);
    const [viewingImage, setViewingImage] = useState<string | null>(null);
    
    // Room Add/Edit Modal States
    const [isRoomModalOpen, setIsRoomModalOpen] = useState(false);
    const [editingRoom, setEditingRoom] = useState<Room | null>(null);

    // Booking Modal States
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [bookingRoom, setBookingRoom] = useState<Room | null>(null);

    // Room Details Modal States
    const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
    const [viewingRoomDetails, setViewingRoomDetails] = useState<Room | null>(null);
    
    // Advanced Filter States
    const [statusFilter, setStatusFilter] = useState<RoomStatus | 'All'>('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<RoomCategory[]>([]);
    const [priceRange, setPriceRange] = useState({ min: '', max: '' });
    const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
    const [dateRange, setDateRange] = useState({ checkIn: '', checkOut: '' });
    const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
    
    // Calendar States
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedRoomForCalendar, setSelectedRoomForCalendar] = useState<string>(rooms.length > 0 ? rooms[0].id : '');
    
    useEffect(() => {
        if (!selectedRoomForCalendar && rooms.length > 0) {
            setSelectedRoomForCalendar(rooms[0].id);
        }
    }, [rooms, selectedRoomForCalendar]);


    const allAmenities = useMemo(() => {
        const amenitiesSet = new Set<string>();
        rooms.forEach(room => room.amenities.forEach(amenity => amenitiesSet.add(amenity)));
        return Array.from(amenitiesSet);
    }, [rooms]);

    // Role-based permissions
    const canManageRooms = user && [UserRole.ADMIN, UserRole.MANAGER].includes(user.role);
    const canPerformActions = user && [UserRole.ADMIN, UserRole.MANAGER, UserRole.HOUSEKEEPING].includes(user.role);
    const canBook = user && [UserRole.ADMIN, UserRole.MANAGER, UserRole.RECEPTIONIST].includes(user.role);
    const isHousekeeping = user?.role === UserRole.HOUSEKEEPING;
    
    const handleToggleCategory = (category: RoomCategory) => {
        setSelectedCategories(prev =>
            prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
        );
    };
    
    const handleToggleAmenity = (amenity: string) => {
        setSelectedAmenities(prev =>
            prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
        );
    };

    const resetFilters = () => {
        setStatusFilter('All');
        setSearchTerm('');
        setSelectedCategories([]);
        setPriceRange({ min: '', max: '' });
        setSelectedAmenities([]);
        setDateRange({ checkIn: '', checkOut: '' });
    };

    const filteredRooms = useMemo(() => {
        const { checkIn, checkOut } = dateRange;
        const hasDateFilter = checkIn && checkOut;

        if (hasDateFilter && new Date(checkOut) <= new Date(checkIn)) {
            return []; // Invalid date range, return no rooms
        }

        return rooms.filter(room => {
            // Date Availability Filter (highest priority)
            if (hasDateFilter) {
                const checkInDate = new Date(checkIn + 'T00:00:00');
                const checkOutDate = new Date(checkOut + 'T00:00:00');

                const isUnavailable = bookings.some(booking => {
                    if (booking.roomId !== room.id) return false;
                    const bookingStart = new Date(booking.checkIn + 'T00:00:00');
                    const bookingEnd = new Date(booking.checkOut + 'T00:00:00');
                    return bookingStart < checkOutDate && bookingEnd > checkInDate;
                });
                
                if (isUnavailable) return false;
            } else {
                // Status Filter (only if no date range is selected)
                if (statusFilter !== 'All' && room.status !== statusFilter) return false;
            }
            
            // Search Term Filter
            const lowercasedSearchTerm = searchTerm.toLowerCase();
            if (searchTerm) {
                const searchMatch =
                    room.roomNumber.toLowerCase().includes(lowercasedSearchTerm) ||
                    room.category.toLowerCase().includes(lowercasedSearchTerm) ||
                    room.amenities.some(amenity =>
                        amenity.toLowerCase().includes(lowercasedSearchTerm)
                    );
                if (!searchMatch) return false;
            }

            // Category Filter
            if (selectedCategories.length > 0 && !selectedCategories.includes(room.category)) return false;

            // Price Filter
            const minPrice = parseFloat(priceRange.min) || 0;
            const maxPrice = parseFloat(priceRange.max) || Infinity;
            if (room.pricePerNight < minPrice || room.pricePerNight > maxPrice) return false;
            
            // Amenities Filter
            if (selectedAmenities.length > 0 && !selectedAmenities.every(a => room.amenities.includes(a))) return false;
            
            return true;
        });
    }, [rooms, statusFilter, searchTerm, selectedCategories, priceRange, selectedAmenities, dateRange, bookings]);
    
    const calendarBookingsForSelectedRoom = useMemo(() => {
        const dailyStatuses: { date: string; status: RoomStatus }[] = [];
        const roomBookings = bookings.filter(b => b.roomId === selectedRoomForCalendar);

        roomBookings.forEach(booking => {
            let currentDate = new Date(booking.checkIn + 'T00:00:00');
            const endDate = new Date(booking.checkOut + 'T00:00:00');
            
            while (currentDate < endDate) {
                dailyStatuses.push({
                    date: currentDate.toISOString().split('T')[0],
                    status: RoomStatus.OCCUPIED,
                });
                currentDate.setDate(currentDate.getDate() + 1);
            }
        });
        return dailyStatuses;
    }, [selectedRoomForCalendar, bookings]);

    const handleOpenAddModal = () => {
        setEditingRoom(null);
        setIsRoomModalOpen(true);
    };

    const handleOpenEditModal = (room: Room) => {
        setEditingRoom(room);
        setIsRoomModalOpen(true);
    };

    const handleSaveRoom = async (roomData: Omit<Room, 'id'>) => {
        if (editingRoom) {
            await updateRoom({ ...editingRoom, ...roomData });
            (window as any).Swal.fire('Success', `Room ${roomData.roomNumber} has been updated.`, 'success');
        } else {
            await addRoom(roomData);
            (window as any).Swal.fire('Success', `Room ${roomData.roomNumber} has been added.`, 'success');
        }
        setIsRoomModalOpen(false);
    };


    const handleDelete = (roomId: string) => {
        (window as any).Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then(async (result:any) => {
            if (result.isConfirmed) {
                try {
                    await deleteRoom(roomId);
                    (window as any).Swal.fire('Deleted!', 'The room has been deleted.', 'success');
                } catch (error) {
                    (window as any).Swal.fire('Error!', 'Could not delete the room.', 'error');
                }
            }
        });
    };
    
    const handleOpenDetailsModal = (room: Room) => {
        setViewingRoomDetails(room);
        setIsDetailsModalOpen(true);
    };

    const handleOpenAssessmentModal = (room: Room) => {
        setAssessingRoom(room);
        setIsAssessmentModalOpen(true);
    };
    
    const handleOpenBookingModal = (room: Room) => {
        setBookingRoom(room);
        setIsBookingModalOpen(true);
    };

    const handleConfirmBooking = async (details: { guestName: string; checkIn: string; checkOut: string }) => {
        if (!bookingRoom) return;

        try {
            await addBooking({
                roomId: bookingRoom.id,
                guestName: details.guestName,
                checkIn: details.checkIn,
                checkOut: details.checkOut,
            });

            await updateRoomStatus(bookingRoom.id, RoomStatus.OCCUPIED);
    
            setIsBookingModalOpen(false);
            (window as any).Swal.fire('Success!', `Room ${bookingRoom.roomNumber} booked for ${details.guestName}.`, 'success');
        } catch (error) {
            (window as any).Swal.fire('Error!', 'Failed to book the room.', 'error');
        }
    };


    const handleSaveAssessment = async (newAssessmentData: Omit<RoomAssessment, 'id'>) => {
        try {
            await addAssessment(newAssessmentData);
            setIsAssessmentModalOpen(false);
            (window as any).Swal.fire('Success', 'Room assessment has been saved.', 'success');
        } catch (error) {
             (window as any).Swal.fire('Error!', 'Could not save the assessment.', 'error');
        }
    };
    
    const getStatusColor = (status: RoomStatus) => {
        switch (status) {
            case RoomStatus.AVAILABLE: return 'bg-green-100 text-green-800';
            case RoomStatus.OCCUPIED: return 'bg-red-100 text-red-800';
            case RoomStatus.MAINTENANCE: return 'bg-yellow-100 text-yellow-800';
            case RoomStatus.DIRTY: return 'bg-purple-100 text-purple-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    const today = new Date().toISOString().split('T')[0];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-gray-800">Room Management</h1>
                {canManageRooms && (
                    <button onClick={handleOpenAddModal} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow">
                        Add New Room
                    </button>
                )}
            </div>

            <div className="bg-white p-4 rounded-lg shadow-md">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="md:col-span-1">
                        <label htmlFor="search" className="sr-only">Search Room</label>
                        <div className="relative">
                             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <input
                                type="text"
                                id="search"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                                placeholder="Search by No., category, amenity..."
                                className="w-full p-2 pl-10 border border-gray-300 rounded-md"
                            />
                        </div>
                    </div>
                    <div className="md:col-span-1">
                        <label htmlFor="status-filter" className="sr-only">Filter by status</label>
                        <select
                            id="status-filter"
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value as RoomStatus | 'All')}
                            className="w-full p-2 border border-gray-300 rounded-md"
                            disabled={!!(dateRange.checkIn && dateRange.checkOut)}
                        >
                            <option value="All">All Statuses</option>
                            {Object.values(RoomStatus).map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                    <div className="md:col-span-1 flex items-center justify-end">
                        <button onClick={() => setShowAdvancedFilters(!showAdvancedFilters)} className="px-4 py-2 text-sm font-medium text-indigo-600 border border-indigo-600 rounded-md hover:bg-indigo-50">
                            {showAdvancedFilters ? 'Hide' : 'Show'} Advanced Filters
                        </button>
                    </div>
                </div>

                {showAdvancedFilters && (
                    <div className="p-4 bg-gray-50 rounded-lg border space-y-4 mb-4">
                        {!isHousekeeping && (
                            <div>
                                <label className="font-semibold text-gray-700">Availability:</label>
                                <div className="flex items-center gap-2 mt-2">
                                    <input
                                        type="date"
                                        aria-label="Check-in Date"
                                        value={dateRange.checkIn}
                                        onChange={e => setDateRange(prev => ({ ...prev, checkIn: e.target.value }))}
                                        className="w-full p-2 border rounded-md"
                                        min={today}
                                    />
                                    <span>-</span>
                                    <input
                                        type="date"
                                        aria-label="Check-out Date"
                                        value={dateRange.checkOut}
                                        onChange={e => setDateRange(prev => ({ ...prev, checkOut: e.target.value }))}
                                        className="w-full p-2 border rounded-md"
                                        min={dateRange.checkIn || today}
                                    />
                                </div>
                            </div>
                        )}
                        <div>
                            <label className="font-semibold text-gray-700">Category:</label>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {Object.values(RoomCategory).map(cat => (
                                    <button key={cat} onClick={() => handleToggleCategory(cat)} className={`px-3 py-1 text-sm rounded-full ${selectedCategories.includes(cat) ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}>{cat}</button>
                                ))}
                            </div>
                        </div>
                        {!isHousekeeping && (
                            <div>
                                <label className="font-semibold text-gray-700">Price per Night ({HOTEL_CONFIG.currencySymbol}):</label>
                                <div className="flex items-center gap-2 mt-2">
                                    <input 
                                        type="number"
                                        placeholder="Min"
                                        value={priceRange.min}
                                        onChange={e => setPriceRange(prev => ({...prev, min: e.target.value}))}
                                        className="w-full p-2 border rounded-md" 
                                    />
                                    <span>-</span>
                                    <input
                                        type="number"
                                        placeholder="Max"
                                        value={priceRange.max}
                                        onChange={e => setPriceRange(prev => ({...prev, max: e.target.value}))}
                                        className="w-full p-2 border rounded-md"
                                    />
                                </div>
                            </div>
                        )}
                        <div>
                            <label className="font-semibold text-gray-700">Amenities:</label>
                            <div className="flex flex-wrap gap-2 mt-2 max-h-24 overflow-y-auto">
                                {allAmenities.map(amenity => (
                                    <button key={amenity} onClick={() => handleToggleAmenity(amenity)} className={`px-3 py-1 text-sm rounded-full ${selectedAmenities.includes(amenity) ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-800'}`}>{amenity}</button>
                                ))}
                            </div>
                        </div>
                        <div className="text-right">
                            <button onClick={resetFilters} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">Reset Filters</button>
                        </div>
                    </div>
                )}
            </div>

            {/* Room Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredRooms.map(room => (
                    <div key={room.id} className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col group">
                        <img src={room.imageUrl || placeholderImageBase64} alt={`Room ${room.roomNumber}`} className="w-full h-40 object-cover" />
                        <div className="p-4 flex-grow flex flex-col">
                            <div className="flex justify-between items-start">
                                <h3 className="text-lg font-bold text-gray-800">Room {room.roomNumber}</h3>
                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(room.status)}`}>{room.status}</span>
                            </div>
                            <p className="text-sm text-gray-600">{room.category}</p>
                            <p className="text-lg font-semibold text-indigo-600 mt-2">{HOTEL_CONFIG.currencySymbol}{room.pricePerNight.toLocaleString()}</p>
                            
                            <div className="mt-auto pt-4 border-t border-gray-200">
                                <div className="flex flex-wrap gap-2">
                                    {canPerformActions && (
                                        <>
                                            {room.status === RoomStatus.DIRTY && (
                                                <button onClick={() => updateRoomStatus(room.id, RoomStatus.AVAILABLE)} className="flex-1 px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600">Mark Clean</button>
                                            )}
                                            {room.status === RoomStatus.AVAILABLE && canBook && (
                                                <button onClick={() => handleOpenBookingModal(room)} className="flex-1 px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600">Book</button>
                                            )}
                                            {room.status === RoomStatus.OCCUPIED && canManageRooms && (
                                                <button onClick={() => updateRoomStatus(room.id, RoomStatus.DIRTY)} className="flex-1 px-2 py-1 text-xs bg-purple-500 text-white rounded hover:bg-purple-600">Check-out</button>
                                            )}
                                        </>
                                    )}
                                </div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    <button onClick={() => handleOpenDetailsModal(room)} className="flex-1 px-2 py-1 text-xs bg-gray-200 text-gray-800 rounded hover:bg-gray-300">Details</button>
                                    {canPerformActions && (
                                        <button onClick={() => handleOpenAssessmentModal(room)} className="flex-1 px-2 py-1 text-xs bg-yellow-500 text-white rounded hover:bg-yellow-600">Assess</button>
                                    )}
                                </div>
                                {canManageRooms && (
                                     <div className="mt-2 flex flex-wrap gap-2">
                                        <button onClick={() => handleOpenEditModal(room)} className="flex-1 px-2 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600">Edit</button>
                                        <button onClick={() => handleDelete(room.id)} className="flex-1 px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {filteredRooms.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-gray-700">No Rooms Found</h3>
                    <p className="text-gray-500 mt-2">Try adjusting your filters or clearing them to see all rooms.</p>
                </div>
            )}

            {!isHousekeeping && (
                <div className="bg-white p-4 rounded-lg shadow-md mt-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Room Availability Calendar</h2>
                    <div className="mb-4">
                        <label htmlFor="room-calendar-select" className="mr-2 font-semibold">Select Room:</label>
                        <select
                            id="room-calendar-select"
                            value={selectedRoomForCalendar}
                            onChange={e => setSelectedRoomForCalendar(e.target.value)}
                            className="p-2 border rounded-md"
                        >
                            {rooms.map(room => <option key={room.id} value={room.id}>Room {room.roomNumber}</option>)}
                        </select>
                    </div>
                    {selectedRoomForCalendar ? (
                        <RoomCalendar bookings={calendarBookingsForSelectedRoom} currentDate={currentDate} setCurrentDate={setCurrentDate} />
                    ) : (
                        <p>Select a room to see its calendar.</p>
                    )}
                </div>
            )}
            
            <HousekeepingTasks />
            <RoomAssessmentHistory assessments={assessments} onViewImage={setViewingImage} />

            {isAssessmentModalOpen && assessingRoom && (
                <RoomAssessmentModal
                    room={assessingRoom}
                    onClose={() => setIsAssessmentModalOpen(false)}
                    onSave={handleSaveAssessment}
                />
            )}
            {isRoomModalOpen && (
                <RoomModal
                    room={editingRoom}
                    onClose={() => setIsRoomModalOpen(false)}
                    onSave={handleSaveRoom}
                />
            )}
            {isBookingModalOpen && bookingRoom && (
                <BookingModal
                    room={bookingRoom}
                    onClose={() => setIsBookingModalOpen(false)}
                    onConfirm={handleConfirmBooking}
                />
            )}
            {isDetailsModalOpen && viewingRoomDetails && (
                 <RoomDetailsModal
                    room={viewingRoomDetails}
                    bookings={bookings}
                    onClose={() => setIsDetailsModalOpen(false)}
                />
            )}

            {viewingImage && (
                <div onClick={() => setViewingImage(null)} className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
                    <img src={viewingImage} alt="Assessment" className="max-w-full max-h-full rounded-lg shadow-2xl" />
                </div>
            )}
        </div>
    );
};

export default RoomManagement;
