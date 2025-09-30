import React, { useState, useMemo } from 'react';
import { Room, RoomCategory } from '../../types';
import { useData } from '../../context/DataContext';
import { HOTEL_CONFIG } from '../../constants';

const RoomCard: React.FC<{ room: Room }> = ({ room }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:scale-105 transition-transform duration-300">
        <img src={room.imageUrl} alt={`Room ${room.roomNumber}`} className="w-full h-48 object-cover"/>
        <div className="p-4">
            <h3 className="text-xl font-bold">{room.category} Room</h3>
            <p className="text-gray-600">Room Number: {room.roomNumber}</p>
            <p className="mt-2 text-indigo-600 font-semibold">{HOTEL_CONFIG.currencySymbol}{room.pricePerNight.toLocaleString()} / night</p>
            <div className="mt-2">
                {room.amenities.map(amenity => (
                    <span key={amenity} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
                        {amenity}
                    </span>
                ))}
            </div>
            <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                Book Now
            </button>
        </div>
    </div>
);

const ClientRoomView: React.FC = () => {
    const { rooms } = useData();
    const [selectedCategory, setSelectedCategory] = useState<RoomCategory | 'All'>('All');

    const availableRooms = useMemo(() => rooms.filter(r => r.status === 'Available'), [rooms]);

    const filteredRooms = useMemo(() => {
        if (selectedCategory === 'All') {
            return availableRooms;
        }
        return availableRooms.filter(r => r.category === selectedCategory);
    }, [selectedCategory, availableRooms]);

    const categories = useMemo(() => ['All', ...Object.values(RoomCategory)], []);

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-800">Our Rooms</h1>
                <p className="text-lg text-gray-600 mt-2">Find the perfect space for your stay.</p>
            </div>

            <div className="flex justify-center space-x-2 bg-white p-2 rounded-full shadow-md">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category as RoomCategory | 'All')}
                        className={`px-4 py-2 rounded-full font-medium transition-colors ${
                            selectedCategory === category
                                ? 'bg-indigo-600 text-white shadow-lg'
                                : 'text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredRooms.map(room => (
                    <RoomCard key={room.id} room={room} />
                ))}
            </div>
        </div>
    );
};

export default ClientRoomView;