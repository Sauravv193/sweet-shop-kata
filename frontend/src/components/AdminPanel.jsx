import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function AdminPanel({ onSweetAdded }) {
    const { token } = useAuth();
    const [formData, setFormData] = useState({
        name: '', category: '', price: '', quantity: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                quantity: parseInt(formData.quantity)
            };

            await axios.post('http://localhost:8080/api/sweets', payload, config);
            
            toast.success('Inventory item created successfully.');
            setFormData({ name: '', category: '', price: '', quantity: '' }); // Reset
            if (onSweetAdded) onSweetAdded();
            
        } catch (err) {
            console.error(err);
            toast.error('Failed to add item.');
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
                <span className="bg-rose-100 text-rose-600 p-1.5 rounded-md">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                </span>
                <h3 className="text-lg font-bold text-slate-800">Add Inventory</h3>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                
                {/* Name */}
                <div className="md:col-span-4">
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Item Name</label>
                    <input 
                        name="name" 
                        value={formData.name} 
                        onChange={handleChange} 
                        placeholder="e.g. Dark Chocolate Bar" 
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white outline-none transition-all text-sm" 
                        required 
                    />
                </div>

                {/* Category */}
                <div className="md:col-span-3">
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Category</label>
                    <input 
                        name="category" 
                        value={formData.category} 
                        onChange={handleChange} 
                        placeholder="e.g. Chocolate" 
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white outline-none transition-all text-sm" 
                        required 
                    />
                </div>

                {/* Price */}
                <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Price</label>
                    <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 text-sm">₹</span>
                        <input 
                            type="number" 
                            step="0.01" 
                            name="price" 
                            value={formData.price} 
                            onChange={handleChange} 
                            placeholder="0.00" 
                            className="w-full pl-6 p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white outline-none transition-all text-sm" 
                            required 
                        />
                    </div>
                </div>

                {/* Stock */}
                <div className="md:col-span-1">
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">Qty</label>
                    <input 
                        type="number" 
                        name="quantity" 
                        value={formData.quantity} 
                        onChange={handleChange} 
                        placeholder="0" 
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white outline-none transition-all text-sm" 
                        required 
                    />
                </div>

                {/* Button */}
                <div className="md:col-span-2">
                    <button type="submit" className="w-full bg-rose-500 text-white p-2.5 rounded-lg font-semibold hover:bg-rose-600 transition-colors shadow-sm text-sm">
                        Create Item
                    </button>
                </div>
            </form>
        </div>
    );
}