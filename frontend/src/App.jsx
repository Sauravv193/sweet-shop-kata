import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import AdminPanel from './components/AdminPanel'; 
import { useEffect, useState } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

/**
 * Dashboard Component
 * The main view of the application. Handles displaying sweets, search, and conditional actions.
 */
const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [search, setSearch] = useState("");
  
  // Access Role to determine permissions
  const { token, logout, role } = useAuth();

  // Initial Data Fetch
  useEffect(() => {
    fetchSweets();
  }, [token]);

  // Fetches sweets (optionally filtered by query)
  const fetchSweets = (query = "") => {
    const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
    const url = query 
      ? `http://localhost:8080/api/sweets/search?query=${query}` 
      : 'http://localhost:8080/api/sweets';
    
    axios.get(url, config)
      .then(res => setSweets(res.data))
      .catch(console.error);
  };

  // Debounced Search Handler could be added here, currently direct
  const handleSearch = (e) => {
    setSearch(e.target.value);
    fetchSweets(e.target.value);
  };

  // --- ACTIONS ---

  const handlePurchase = async (id, name) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`http://localhost:8080/api/sweets/${id}/purchase`, {}, config);
      toast.success(`Enjoy your ${name}! 🍬`);
      fetchSweets(search); 
    } catch (err) {
      toast.error("Sorry, that item is out of stock.");
    }
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Confirm deletion of this item?")) return;
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.delete(`http://localhost:8080/api/sweets/${id}`, config);
      toast.success("Item removed from inventory.");
      fetchSweets(search);
    } catch (err) {
      toast.error("Permission Denied.");
    }
  };

  const handleRestock = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      await axios.post(`http://localhost:8080/api/sweets/${id}/restock`, 10, { 
        headers: { ...config.headers, 'Content-Type': 'application/json' } 
      });
      toast.success("Stock updated (+10).");
      fetchSweets(search);
    } catch (err) {
      toast.error("Permission Denied.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      <Toaster position="top-right" toastOptions={{ className: 'text-sm font-medium' }} />

      {/* --- Navbar --- */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Logo & User Status */}
          <div className="flex items-center gap-3">
             <div className="bg-rose-100 p-2 rounded-full text-2xl">🍭</div>
             <div>
                <h1 className="text-xl font-bold tracking-tight text-slate-900">Sweet Shop</h1>
                {role === 'ADMIN' ? (
                    <span className="text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-100">
                        Admin Access
                    </span>
                ) : (
                    <span className="text-xs text-slate-500">Guest Customer</span>
                )}
             </div>
          </div>
          
          {/* Search & Logout */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative group w-full md:w-64">
                <input 
                    type="text" 
                    placeholder="Search for treats..." 
                    value={search} 
                    onChange={handleSearch}
                    className="w-full px-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-rose-200 focus:bg-white transition-all outline-none"
                />
            </div>
            <button 
                onClick={logout} 
                className="px-5 py-2 text-sm font-medium text-slate-600 hover:text-rose-600 bg-transparent hover:bg-rose-50 rounded-full transition-colors"
            >
                Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* --- Main Content --- */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        
        {/* Admin Panel Injection */}
        {role === 'ADMIN' && (
           <div className="mb-10">
               <AdminPanel onSweetAdded={() => fetchSweets(search)} />
           </div>
        )}

        {/* Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sweets.map(sweet => (
            <div key={sweet.id} className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              
              {/* Card Header */}
              <div className="p-5 flex-grow">
                <div className="flex justify-between items-start mb-3">
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 rounded-md">
                        {sweet.category}
                    </span>
                    
                    {/* Admin: Delete Button */}
                    {role === 'ADMIN' && (
                        <button 
                            onClick={() => handleDelete(sweet.id)}
                            className="text-slate-300 hover:text-red-500 transition-colors"
                            title="Remove Item"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    )}
                </div>

                <h3 className="text-lg font-bold text-slate-800 mb-1">{sweet.name}</h3>
                
                <div className="flex items-baseline gap-1 mt-4">
                    <span className="text-2xl font-bold text-slate-900">₹{sweet.price}</span>
                    <span className="text-sm text-slate-400 font-medium">/ each</span>
                </div>
              </div>

              {/* Card Footer / Actions */}
              <div className="p-5 pt-0 border-t border-slate-50 bg-slate-50/50 mt-auto">
                 <div className="flex justify-between items-center mb-3 pt-3">
                    <span className={`text-xs font-semibold ${sweet.quantity === 0 ? 'text-red-500' : 'text-slate-500'}`}>
                        {sweet.quantity === 0 ? 'Out of Stock' : `${sweet.quantity} left in stock`}
                    </span>
                 </div>

                 <div className="flex gap-2">
                    {/* User: Buy Button */}
                    <button 
                        onClick={() => handlePurchase(sweet.id, sweet.name)}
                        disabled={sweet.quantity === 0}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all active:scale-95
                        ${sweet.quantity > 0 
                            ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-sm' 
                            : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
                    >
                        {sweet.quantity > 0 ? 'Add to Cart' : 'Sold Out'}
                    </button>
                    
                    {/* Admin: Restock Button */}
                    {role === 'ADMIN' && (
                        <button 
                            onClick={() => handleRestock(sweet.id)}
                            className="px-3 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors flex items-center justify-center"
                            title="Restock Inventory (+10)"
                        >
                            +
                        </button>
                    )}
                 </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {sweets.length === 0 && (
            <div className="text-center py-20">
                <p className="text-slate-400 text-lg">No treats found matching your search.</p>
                <button onClick={() => {setSearch(""); fetchSweets("")}} className="text-rose-500 text-sm font-medium hover:underline mt-2">Clear search</button>
            </div>
        )}
      </main>
    </div>
  );
};

// Main App Entry
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

// Security Wrapper
const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/login" />;
};

export default App;