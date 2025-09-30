

import React, { useState } from 'react';
import { analyzeFeedbackSentiment } from '../../services/geminiService';
import { useData } from '../../context/DataContext';

const StarRating: React.FC<{ rating: number; setRating: (rating: number) => void }> = ({ rating, setRating }) => {
    return (
        <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <svg
                    key={star}
                    onClick={() => setRating(star)}
                    className={`w-10 h-10 cursor-pointer ${rating >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.366 2.445a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.366-2.445a1 1 0 00-1.175 0l-3.366 2.445c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.074 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                </svg>
            ))}
        </div>
    );
};

const GuestFeedback: React.FC = () => {
    const { addFeedback } = useData();
    const [rating, setRating] = useState(0);
    const [category, setCategory] = useState<'General' | 'Cleanliness' | 'Staff' | 'Amenities'>('General');
    const [comments, setComments] = useState('');
    const [guestName, setGuestName] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (guestName.trim() === '' || comments.trim() === '' || rating === 0) {
            (window as any).Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Please provide your name, a rating, and some comments before submitting.',
            });
            return;
        }

        setIsLoading(true);
        try {
            // First, save the feedback to the Google Sheet
            await addFeedback({
                guestName,
                rating,
                category,
                comments,
                date: new Date().toISOString().split('T')[0]
            });

            // Then, perform AI analysis for immediate user feedback
            const result = await analyzeFeedbackSentiment(comments);
            (window as any).Swal.fire({
                icon: 'success',
                title: 'Thank You!',
                html: `
                    <p>Your feedback has been submitted successfully.</p>
                    <div class="mt-4 text-left bg-gray-100 p-3 rounded-lg">
                        <p><strong>AI Sentiment Analysis:</strong> <span class="font-semibold text-indigo-600">${result.sentiment}</span></p>
                        <p><strong>AI Summary:</strong> ${result.summary}</p>
                    </div>
                `,
            });
            // Reset form
            setRating(0);
            setCategory('General');
            setComments('');
            setGuestName('');
        } catch (error) {
            console.error(error);
            (window as any).Swal.fire({
                icon: 'error',
                title: 'Submission Failed',
                text: 'Could not submit your feedback. Please try again later.',
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-800">Share Your Feedback</h1>
                <p className="text-lg text-gray-600 mt-2">We value your opinion and strive to improve our services.</p>
            </div>

            <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                     <div>
                        <label htmlFor="guestName" className="block text-lg font-medium text-gray-700">Your Name</label>
                        <input
                            id="guestName"
                            type="text"
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="e.g., Jane Doe"
                            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-lg font-medium text-gray-700 mb-2">Overall Rating</label>
                        <StarRating rating={rating} setRating={setRating} />
                    </div>
                    
                    <div>
                        <label htmlFor="category" className="block text-lg font-medium text-gray-700">Category</label>
                        <select
                            id="category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value as any)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md shadow-sm"
                        >
                            <option>General</option>
                            <option>Cleanliness</option>
                            <option>Staff</option>
                            <option>Amenities</option>
                        </select>
                    </div>

                    <div>
                         <label htmlFor="comments" className="block text-lg font-medium text-gray-700">Comments</label>
                         <textarea
                            id="comments"
                            rows={6}
                            value={comments}
                            onChange={(e) => setComments(e.target.value)}
                            placeholder="Tell us about your experience..."
                            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                         />
                    </div>

                     <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400"
                    >
                         {isLoading ? 'Submitting...' : 'Submit Feedback'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default GuestFeedback;