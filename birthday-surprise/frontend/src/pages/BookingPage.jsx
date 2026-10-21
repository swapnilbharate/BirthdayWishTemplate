import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const BookingPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    location: '',
    branch: ''
  });

  const locations = [
    {
      id: 'starbucks',
      name: 'Starbucks',
      branches: ['Phoenix Mall', 'FC Road'],
      color: 'from-green-600 to-green-800'
    },
    {
      id: 'thirdwave',
      name: 'Third Wave Coffee',
      branches: ['Baner', 'Koregaon Park'],
      color: 'from-orange-400 to-orange-600'
    },
    {
      id: 'cafepeter',
      name: 'Cafe Peter',
      branches: ['Viman Nagar', 'Kothrud'],
      color: 'from-red-500 to-red-700'
    },
    {
      id: 'iranicafe',
      name: 'Irani Cafe',
      branches: ['Karve Nagar', 'Aundh'],
      color: 'from-yellow-600 to-amber-800'
    }
  ];

  const handleNext = () => setStep(step + 1);

  const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 }
  };

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Progress bar */}
        <div className="flex gap-2 mb-12">
          {[1, 2, 3].map(i => (
            <div key={i} className={`h-2 flex-1 rounded-full transition-colors duration-500 ${step >= i ? 'bg-primary shadow-[0_0_10px_rgba(255,75,114,0.5)]' : 'bg-white/10'}`} />
          ))}
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-center"
            >
              <h2 className="text-4xl font-display mb-8">Select a Date</h2>
              {/* Very simplified calendar for demonstration */}
              <div className="grid grid-cols-4 md:grid-cols-7 gap-4 max-w-lg mx-auto">
                {Array.from({length: 14}).map((_, i) => {
                  const dateNum = 29 + i; // from 29 August onwards
                  const month = dateNum > 31 ? 'Sep' : 'Aug';
                  const displayNum = dateNum > 31 ? dateNum - 31 : dateNum;
                  const dateStr = `${displayNum} ${month}`;
                  const isSelected = bookingData.date === dateStr;
                  
                  return (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setBookingData({...bookingData, date: dateStr})}
                      className={`p-4 rounded-xl border ${isSelected ? 'bg-primary border-primary text-white' : 'bg-white/5 border-white/10 hover:border-primary/50'}`}
                    >
                      <div className="text-xl font-bold">{displayNum}</div>
                      <div className="text-xs">{month}</div>
                    </motion.button>
                  );
                })}
              </div>
              <button
                disabled={!bookingData.date}
                onClick={handleNext}
                className="mt-12 px-10 py-3 bg-white text-dark font-bold rounded-full disabled:opacity-50"
              >
                Next ➔
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-center"
            >
              <h2 className="text-4xl font-display mb-8">What time works best?</h2>
              <div className="flex flex-wrap justify-center gap-4">
                {['5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM', '9:00 PM'].map(time => (
                  <motion.button
                    key={time}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setBookingData({...bookingData, time})}
                    className={`px-8 py-4 rounded-xl border text-xl ${bookingData.time === time ? 'bg-primary border-primary' : 'bg-white/5 border-white/10 hover:border-primary/50'}`}
                  >
                    {time}
                  </motion.button>
                ))}
              </div>
              <div className="mt-12 flex justify-center gap-4">
                <button onClick={() => setStep(1)} className="px-8 py-3 bg-white/10 rounded-full">Back</button>
                <button
                  disabled={!bookingData.time}
                  onClick={handleNext}
                  className="px-8 py-3 bg-white text-dark font-bold rounded-full disabled:opacity-50"
                >
                  Next ➔
                </button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="text-center w-full"
            >
              <h2 className="text-4xl font-display mb-2">Where to?</h2>
              <p className="text-light/70 mb-8">Select a place and its branch</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {locations.map(loc => (
                  <div key={loc.id} className={`p-6 rounded-2xl bg-gradient-to-br ${loc.color} bg-opacity-20 backdrop-blur-sm border border-white/10`}>
                    <h3 className="text-2xl font-bold mb-4">{loc.name}</h3>
                    <div className="flex gap-3 justify-center">
                      {loc.branches.map(branch => {
                        const isSelected = bookingData.location === loc.name && bookingData.branch === branch;
                        return (
                          <button
                            key={branch}
                            onClick={() => setBookingData({...bookingData, location: loc.name, branch})}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${isSelected ? 'bg-white text-dark shadow-lg' : 'bg-black/30 hover:bg-black/50 text-white'}`}
                          >
                            {branch}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-12 flex justify-center gap-4">
                <button onClick={() => setStep(2)} className="px-8 py-3 bg-white/10 rounded-full">Back</button>
                <button
                  disabled={!bookingData.location}
                  onClick={() => navigate('/confirmation', { state: bookingData })}
                  className="px-8 py-3 bg-primary text-white font-bold rounded-full disabled:opacity-50"
                >
                  Finalize ➔
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BookingPage;
