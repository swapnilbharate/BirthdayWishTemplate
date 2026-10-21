import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { useMusic } from '../context/MusicContext';

const InteractivePage = () => {
  const navigate = useNavigate();
  const [balloons, setBalloons] = useState([1, 2, 3, 4, 5]);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [lightsOff, setLightsOff] = useState(false);
  const [openedGifts, setOpenedGifts] = useState([]);
  
  const gifts = [
    { id: 1, content: "🍫 A Virtual Chocolate", icon: "🍫" },
    { id: 2, content: "💐 Beautiful Flowers", icon: "💐" },
    { id: 3, content: "💌 A Cute Note", icon: "💌" }
  ];

  const handleBurst = (id, event) => {
    // Confetti at balloon position
    const rect = event.target.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { x, y },
      colors: ['#ff4b72', '#ff8da1', '#ffffff']
    });

    setBalloons(balloons.filter(b => b !== id));
  };

  const handleBlowCandles = () => {
    setLightsOff(true);
    setTimeout(() => {
      setCandlesBlown(true);
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
      });
      setTimeout(() => setLightsOff(false), 2000);
    }, 1000);
  };

  const handleOpenGift = (id) => {
    if (!openedGifts.includes(id)) {
      setOpenedGifts([...openedGifts, id]);
      confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.8 }
      });
    }
  };

  return (
    <motion.div 
      className={`min-h-screen relative overflow-hidden transition-colors duration-1000 ${lightsOff ? 'bg-black' : 'bg-dark'}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Floating Balloons */}
      <div className="absolute inset-0 pointer-events-none">
        {balloons.map((id, i) => (
          <motion.div
            key={id}
            className="absolute cursor-pointer pointer-events-auto text-6xl drop-shadow-[0_0_15px_rgba(255,75,114,0.5)]"
            style={{ left: `${15 + (i * 15)}%`, bottom: '-10%' }}
            animate={{ 
              y: ['0vh', '-110vh'],
              x: [0, Math.sin(i) * 50, 0] 
            }}
            transition={{ 
              duration: 8 + (i % 3) * 2, 
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5
            }}
            onClick={(e) => handleBurst(id, e)}
            whileHover={{ scale: 1.1 }}
          >
            🎈
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-4 h-screen flex flex-col items-center justify-center relative z-10">
        
        {/* Cake Section */}
        <div className="mb-20 text-center">
          <motion.div 
            className="text-8xl relative cursor-pointer inline-block"
            onClick={!candlesBlown ? handleBlowCandles : undefined}
            whileHover={!candlesBlown ? { scale: 1.05 } : {}}
          >
            🎂
            {!candlesBlown && (
              <motion.div 
                className="absolute -top-6 left-1/2 -translate-x-1/2 text-4xl"
                animate={{ opacity: [1, 0.5, 1], scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 0.3 }}
              >
                🔥
              </motion.div>
            )}
            {candlesBlown && (
              <motion.div 
                className="absolute -top-10 -left-10 w-full text-center whitespace-nowrap text-2xl font-handwriting text-primary text-glow"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: -20 }}
              >
                Make a Wish! ✨
              </motion.div>
            )}
          </motion.div>
          {!candlesBlown && (
            <p className="text-light/70 mt-4 font-sans text-sm tracking-widest uppercase">Click the cake to blow the candles</p>
          )}
        </div>

        {/* Gifts Section */}
        <div className="flex gap-8 md:gap-16 items-end mt-10">
          {gifts.map((gift) => (
            <motion.div 
              key={gift.id}
              className="relative flex flex-col items-center"
            >
              <AnimatePresence>
                {!openedGifts.includes(gift.id) ? (
                  <motion.div
                    className="text-6xl cursor-pointer drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                    animate={{ rotate: [-2, 2, -2] }}
                    transition={{ repeat: Infinity, duration: 0.1, repeatType: 'reverse' }}
                    onClick={() => handleOpenGift(gift.id)}
                    exit={{ scale: 0, opacity: 0 }}
                  >
                    🎁
                  </motion.div>
                ) : (
                  <motion.div
                    className="glass-panel p-4 rounded-xl text-center absolute bottom-0 w-32"
                    initial={{ scale: 0, y: 20 }}
                    animate={{ scale: 1, y: -20 }}
                  >
                    <div className="text-4xl mb-2">{gift.icon}</div>
                    <div className="text-xs text-light font-display">{gift.content}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Next Button */}
        <AnimatePresence>
          {candlesBlown && openedGifts.length > 0 && (
            <motion.button
              className="absolute bottom-10 px-8 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold shadow-[0_0_20px_rgba(255,75,114,0.4)] hover:shadow-[0_0_30px_rgba(255,75,114,0.6)] transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/gallery')}
            >
              See Memories ➔
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default InteractivePage;
