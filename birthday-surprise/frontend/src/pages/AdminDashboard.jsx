import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [reservations, setReservations] = useState([]);
  const [error, setError] = useState('');

  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  axios.defaults.withCredentials = true; // Send cookies

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${apiUrl}/auth/login`, { username, password });
      setIsAuthenticated(true);
      fetchReservations();
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  const fetchReservations = async () => {
    try {
      const { data } = await axios.get(`${apiUrl}/reservations`);
      setReservations(data);
    } catch (err) {
      setError('Failed to fetch data');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await axios.delete(`${apiUrl}/reservations/${id}`);
        fetchReservations();
      } catch (err) {
        setError('Failed to delete');
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center p-4">
        <form onSubmit={handleLogin} className="glass-panel p-8 rounded-2xl max-w-md w-full text-white">
          <h2 className="text-3xl font-display mb-6">Admin Login</h2>
          {error && <p className="text-red-400 mb-4">{error}</p>}
          <div className="mb-4">
            <label className="block text-sm mb-2">Username</label>
            <input 
              type="text" 
              value={username} 
              onChange={e => setUsername(e.target.value)}
              className="w-full p-3 rounded bg-black/30 border border-white/20 text-white outline-none focus:border-primary"
            />
          </div>
          <div className="mb-6">
            <label className="block text-sm mb-2">Password</label>
            <input 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              className="w-full p-3 rounded bg-black/30 border border-white/20 text-white outline-none focus:border-primary"
            />
          </div>
          <button type="submit" className="w-full py-3 bg-primary text-white font-bold rounded hover:bg-[#ff8da1] transition-colors">
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-display font-bold">Admin Dashboard</h1>
          <button onClick={() => setIsAuthenticated(false)} className="px-4 py-2 bg-white/10 rounded hover:bg-white/20">Logout</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="glass-panel p-6 rounded-xl border-l-4 border-l-primary">
            <h3 className="text-white/50 text-sm font-bold uppercase tracking-wider mb-2">Total Responses</h3>
            <p className="text-4xl font-display">{reservations.length}</p>
          </div>
          {/* Add more stat cards as needed */}
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5 border-b border-white/10">
                <tr>
                  <th className="p-4 font-bold text-white/50 text-sm uppercase tracking-wider">Date</th>
                  <th className="p-4 font-bold text-white/50 text-sm uppercase tracking-wider">Time</th>
                  <th className="p-4 font-bold text-white/50 text-sm uppercase tracking-wider">Location</th>
                  <th className="p-4 font-bold text-white/50 text-sm uppercase tracking-wider">Branch</th>
                  <th className="p-4 font-bold text-white/50 text-sm uppercase tracking-wider">Submitted</th>
                  <th className="p-4 font-bold text-white/50 text-sm uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {reservations.map(res => (
                  <tr key={res._id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-semibold">{res.selectedDate}</td>
                    <td className="p-4 font-semibold">{res.selectedTime}</td>
                    <td className="p-4 font-semibold text-primary">{res.selectedLocation}</td>
                    <td className="p-4 text-white/70">{res.selectedBranch}</td>
                    <td className="p-4 text-white/50 text-sm">{new Date(res.createdAt).toLocaleString()}</td>
                    <td className="p-4">
                      <button onClick={() => handleDelete(res._id)} className="text-red-400 hover:text-red-300 text-sm font-bold">Delete</button>
                    </td>
                  </tr>
                ))}
                {reservations.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-8 text-center text-white/50">No reservations found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
