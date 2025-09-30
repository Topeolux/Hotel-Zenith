import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const AdminPanel: React.FC = () => {
    const { user, changePassword } = useAuth();
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    if (!user) return null;
    
    const handleSaveChanges = async () => {
        // Handle password change
        if (newPassword) {
            if (newPassword !== confirmPassword) {
                (window as any).Swal.fire({
                    icon: 'error',
                    title: 'Passwords Do Not Match',
                    text: 'Please ensure both password fields are identical.',
                });
                return;
            }

            if (newPassword.length < 8) {
                (window as any).Swal.fire({
                    icon: 'error',
                    title: 'Password Too Short',
                    text: 'Your new password must be at least 8 characters long.',
                });
                return;
            }

            const success = await changePassword(newPassword);
            if (success) {
                (window as any).Swal.fire({
                    icon: 'success',
                    title: 'Password Updated!',
                    text: 'Your password has been changed successfully.',
                    timer: 2000,
                    showConfirmButton: false
                });
                setNewPassword('');
                setConfirmPassword('');
            } else {
                 (window as any).Swal.fire({
                    icon: 'error',
                    title: 'Update Failed',
                    text: 'Could not update your password. Please try again later.',
                });
            }
        } else {
             // Handle other profile changes (like username, which is not implemented on backend)
            (window as any).Swal.fire({
                icon: 'info',
                title: 'No Changes Detected',
                text: 'Enter a new password to update it.',
                timer: 2000,
                showConfirmButton: false
            });
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Settings</h1>

            <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
                <h2 className="text-2xl font-semibold text-gray-700 mb-6 border-b pb-4">My Profile</h2>
                
                <div className="flex items-center space-x-6 mb-8">
                    <img
                        className="w-24 h-24 rounded-full object-cover border-4 border-indigo-300"
                        src={user.avatar}
                        alt={user.username}
                    />
                    <div>
                        <h3 className="text-xl font-bold">{user.username}</h3>
                        <p className="text-gray-500">{user.role}</p>
                        <button className="mt-2 text-sm text-indigo-600 hover:underline">Change Avatar</button>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">Username</label>
                        <input 
                            type="text" 
                            id="username" 
                            defaultValue={user.username} 
                            className="mt-1 block w-full px-3 py-2 bg-gray-200 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            readOnly // Username change is not supported in this version
                        />
                         <p className="mt-1 text-xs text-gray-500">Username cannot be changed.</p>
                    </div>
                     <div>
                        <label htmlFor="new-password"  className="block text-sm font-medium text-gray-700">New Password</label>
                        <input 
                            type="password" 
                            id="new-password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password (min. 8 characters)" 
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                     <div>
                        <label htmlFor="confirm-password"  className="block text-sm font-medium text-gray-700">Confirm New Password</label>
                        <input 
                            type="password" 
                            id="confirm-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t">
                     <button
                        onClick={handleSaveChanges}
                        className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 shadow"
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;