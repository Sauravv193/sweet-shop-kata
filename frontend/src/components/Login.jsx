import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

/**
 * Login Component
 * Displays a clean login form and handles API communication.
 */
export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // API Call
      const res = await axios.post('http://localhost:8080/api/auth/login', {
        username,
        password
      });
      
      // Update Context with Token AND Role
      login(res.data.token, res.data.role);
      
      // Navigate to Dashboard
      navigate('/'); 
    } catch (err) {
      console.error("Login failed:", err);
      setError('Invalid username or password');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100 w-96">
        
        {/* Header Section */}
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800">Welcome Back</h2>
            <p className="text-slate-500 text-sm mt-2">Please enter your details to sign in.</p>
        </div>

        {error && (
            <div className="bg-red-50 text-red-500 text-sm p-3 rounded mb-4 text-center">
                {error}
            </div>
        )}
        
        {/* Form Section */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Username</label>
            <input
                type="text"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
            <input
                type="password"
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 outline-none transition-all"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
            />
          </div>

          <button type="submit" className="w-full bg-rose-500 text-white p-3 rounded-lg font-semibold hover:bg-rose-600 transition-colors shadow-sm">
            Sign In
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Don't have an account? <Link to="/register" className="text-rose-500 font-medium hover:underline">Create account</Link>
          </p>
        </div>
      </div>
    </div>
  );
}