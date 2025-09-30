
import React, { useState, useMemo } from 'react';
import { useData } from '../../context/DataContext';
import { Transaction, Invoice } from '../../types';
import { PlusIcon, TrashIcon, HOTEL_CONFIG } from '../../constants';
import StatCard from '../dashboard/StatCard';

const AddInvoiceModal: React.FC<{
    onClose: () => void;
    onSave: (invoiceData: Omit<Invoice, 'id'>) => void;
}> = ({ onClose, onSave }) => {
    const [guestName, setGuestName] = useState('');
    const [roomNumber, setRoomNumber] = useState('');
    const [items, setItems] = useState<{ description: string; amount: number }[]>([{ description: '', amount: 0 }]);

    const handleAddItem = () => {
        setItems([...items, { description: '', amount: 0 }]);
    };
    
    const handleRemoveItem = (index: number) => {
        if (items.length > 1) {
            setItems(items.filter((_, i) => i !== index));
        }
    };

    const handleItemChange = (index: number, field: 'description' | 'amount', value: string) => {
        const newItems = [...items];
        if (field === 'amount') {
            newItems[index][field] = parseFloat(value) || 0;
        } else {
            newItems[index][field] = value;
        }
        setItems(newItems);
    };

    const totalAmount = useMemo(() => items.reduce((sum, item) => sum + item.amount, 0), [items]);

    const handleSave = () => {
        if (!guestName || !roomNumber || items.some(i => !i.description || i.amount <= 0)) {
            (window as any).Swal.fire('Error', 'Please fill all fields and ensure item amounts are positive.', 'error');
            return;
        }
        
        const today = new Date().toISOString().split('T')[0];
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14); // Due in 14 days

        const newInvoice: Omit<Invoice, 'id'> = {
            invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
            guestName,
            roomNumber,
            issueDate: today,
            dueDate: dueDate.toISOString().split('T')[0],
            items,
            totalAmount,
            status: 'Unpaid',
        };
        onSave(newInvoice);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-6 rounded-lg shadow-2xl max-w-2xl w-full">
                <h2 className="text-2xl font-bold mb-6">Create New Invoice</h2>
                <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="guestName" className="block text-sm font-medium text-gray-700">Guest Name</label>
                            <input type="text" id="guestName" value={guestName} onChange={e => setGuestName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                        </div>
                        <div>
                            <label htmlFor="roomNumber" className="block text-sm font-medium text-gray-700">Room Number</label>
                            <input type="text" id="roomNumber" value={roomNumber} onChange={e => setRoomNumber(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" />
                        </div>
                    </div>
                    
                    <h3 className="font-semibold text-lg border-t pt-4">Invoice Items</h3>
                    {items.map((item, index) => (
                        <div key={index} className="flex items-center space-x-2">
                            <input
                                type="text"
                                placeholder="Item Description"
                                value={item.description}
                                onChange={e => handleItemChange(index, 'description', e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded-md"
                            />
                            <input
                                type="number"
                                placeholder="Amount"
                                value={item.amount || ''}
                                onChange={e => handleItemChange(index, 'amount', e.target.value)}
                                className="w-48 p-2 border border-gray-300 rounded-md"
                            />
                            <button
                                onClick={() => handleRemoveItem(index)}
                                className="p-2 text-red-500 hover:bg-red-100 rounded-full disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-red-300"
                                disabled={items.length === 1}
                                title={items.length > 1 ? 'Remove Item' : 'Cannot remove the last item'}
                                aria-label={items.length > 1 ? `Remove item ${index + 1}` : 'Cannot remove the last item'}
                            >
                                <TrashIcon />
                            </button>
                        </div>
                    ))}
                    <button onClick={handleAddItem} className="flex items-center px-4 py-2 text-sm font-medium text-white bg-indigo-500 rounded-md hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        <PlusIcon className="w-4 h-4 mr-1"/> Add Item
                    </button>
                    <div className="text-right font-bold text-xl mt-4">
                        Total: {HOTEL_CONFIG.currencySymbol}{totalAmount.toLocaleString()}
                    </div>
                </div>
                <div className="mt-6 flex justify-end space-x-4 border-t pt-4">
                    <button onClick={onClose} className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400">Cancel</button>
                    <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">Save Invoice</button>
                </div>
            </div>
        </div>
    );
};

const FinanceDashboard: React.FC = () => {
    const { transactions, invoices, addInvoice, updateInvoiceStatus } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const financialSummary = useMemo(() => {
        const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
        const totalExpense = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
        const netProfit = totalIncome - totalExpense;
        const outstandingAmount = invoices.filter(i => i.status !== 'Paid').reduce((sum, i) => sum + i.totalAmount, 0);
        return { totalIncome, totalExpense, netProfit, outstandingAmount };
    }, [transactions, invoices]);

    const handleSaveInvoice = async (invoiceData: Omit<Invoice, 'id'>) => {
        try {
            await addInvoice(invoiceData);
            setIsModalOpen(false);
            (window as any).Swal.fire('Success!', 'New invoice has been created.', 'success');
        } catch (error) {
            (window as any).Swal.fire('Error!', 'Could not create the invoice.', 'error');
        }
    };

    const handleStatusChange = async (invoiceId: string, newStatus: 'Paid' | 'Unpaid' | 'Overdue') => {
        try {
            await updateInvoiceStatus(invoiceId, newStatus);
             (window as any).Swal.fire({
                icon: 'success',
                title: 'Status Updated',
                toast: true,
                position: 'top-end',
                showConfirmButton: false,
                timer: 2000
             });
        } catch (error) {
            (window as any).Swal.fire('Error!', 'Could not update invoice status.', 'error');
        }
    };

    const getStatusColor = (status: 'Paid' | 'Unpaid' | 'Overdue') => {
        switch(status) {
            case 'Paid': return 'bg-green-100 text-green-800';
            case 'Unpaid': return 'bg-yellow-100 text-yellow-800';
            case 'Overdue': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">Finance Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Income" value={`${HOTEL_CONFIG.currencySymbol}${financialSummary.totalIncome.toLocaleString()}`} description="All income transactions" />
                <StatCard title="Total Expense" value={`${HOTEL_CONFIG.currencySymbol}${financialSummary.totalExpense.toLocaleString()}`} description="All expense transactions" />
                <StatCard title="Net Profit" value={`${HOTEL_CONFIG.currencySymbol}${financialSummary.netProfit.toLocaleString()}`} description="Income minus expenses" />
                <StatCard title="Outstanding Invoices" value={`${HOTEL_CONFIG.currencySymbol}${financialSummary.outstandingAmount.toLocaleString()}`} description="Total amount unpaid" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Invoices</h2>
                    <button onClick={() => setIsModalOpen(true)} className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 shadow">
                        <PlusIcon className="w-5 h-5"/>
                        <span className="ml-2 hidden sm:inline">Create Invoice</span>
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice #</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {invoices.map(invoice => (
                                <tr key={invoice.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{invoice.invoiceNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.guestName} (Room {invoice.roomNumber})</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{invoice.dueDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-700">{HOTEL_CONFIG.currencySymbol}{invoice.totalAmount.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <select
                                            value={invoice.status}
                                            onChange={(e) => handleStatusChange(invoice.id, e.target.value as any)}
                                            className={`p-1 border rounded-md text-xs ${getStatusColor(invoice.status)} border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500`}
                                        >
                                            <option value="Unpaid">Unpaid</option>
                                            <option value="Paid">Paid</option>
                                            <option value="Overdue">Overdue</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                 <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
                 <div className="overflow-x-auto">
                    <table className="min-w-full bg-white">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                           {transactions.map(t => (
                               <tr key={t.id} className="hover:bg-gray-50">
                                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{t.date}</td>
                                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{t.description}</td>
                                   <td className="px-6 py-4 whitespace-nowrap">
                                       <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${t.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {t.type}
                                       </span>
                                   </td>
                                   <td className={`px-6 py-4 whitespace-nowrap text-right text-sm font-semibold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                       {t.type === 'income' ? '+' : '-'}{HOTEL_CONFIG.currencySymbol}{t.amount.toLocaleString()}
                                   </td>
                               </tr>
                           ))}
                        </tbody>
                    </table>
                 </div>
            </div>

            {isModalOpen && <AddInvoiceModal onClose={() => setIsModalOpen(false)} onSave={handleSaveInvoice} />}
        </div>
    );
};

export default FinanceDashboard;
