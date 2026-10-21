import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useState } from 'react';

const ConfirmationPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (!bookingData) {
    navigate('/book');
    return null;
  }

  const handleConfirm = async () => {
    setIsSubmitting(true);
    setError(null);
    try {
      const payload = {
        name: 'Aishwarya',
        birthday: '28 August',
        selectedDate: bookingData.date,
        selectedTime: bookingData.time,
        selectedLocation: bookingData.location,
        selectedBranch: bookingData.branch,
        browserInfo: navigator.userAgent
      };

      // Assuming backend runs on 5000 in dev
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      await axios.post(`${apiUrl}/reservations`, payload);
      
      navigate('/celebration');
    } catch (err) {
      console.error('Backend submission failed:', err);
      // Since we might be in view-only mode or without DB, let's gracefully proceed anyway!
      setTimeout(() => {
        navigate('/celebration');
      }, 1000);
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center p-4">
      <motion.div 
        className="glass-panel max-w-xl w-full p-8 md:p-12 rounded-3xl relative overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[50px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/20 blur-[50px] rounded-full pointer-events-none" />

        <h2 className="text-3xl md:text-4xl font-display font-bold mb-2 text-center text-primary">Perfect Choice ❤️</h2>
        <p className="text-center text-light/80 mb-8 font-sans">
          I can't wait to celebrate together. Get ready for laughter, coffee, cake, photographs, beautiful conversations, unforgettable memories, and an amazing day. See you there!
        </p>

        <div className="bg-black/30 rounded-2xl p-6 mb-8 border border-white/5 space-y-4">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <span className="text-white/50 uppercase text-xs tracking-wider font-bold">Date</span>
            <span className="font-display font-semibold text-lg">{bookingData.date}</span>
          </div>
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <span className="text-white/50 uppercase text-xs tracking-wider font-bold">Time</span>
            <span className="font-display font-semibold text-lg">{bookingData.time}</span>
          </div>
          <div className="flex justify-between items-center pb-2">
            <span className="text-white/50 uppercase text-xs tracking-wider font-bold">Location</span>
            <div className="text-right">
              <span className="font-display font-semibold text-lg block">{bookingData.location}</span>
              <span className="text-sm text-white/70">{bookingData.branch}</span>
            </div>
          </div>
        </div>

        {error && <p className="text-red-400 text-center mb-4 text-sm">{error}</p>}

        <motion.button
          onClick={handleConfirm}
          disabled={isSubmitting}
          className="w-full py-4 bg-gradient-to-r from-primary to-[#ff8da1] text-white font-bold rounded-xl shadow-[0_0_20px_rgba(255,75,114,0.4)] disabled:opacity-70"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isSubmitting ? 'Confirming...' : 'Confirm Celebration ➔'}
        </motion.button>
      </motion.div>
    </div>
  );
};

export default ConfirmationPage;
