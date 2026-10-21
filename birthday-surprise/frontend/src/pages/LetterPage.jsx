import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const LetterPage = () => {
  const navigate = useNavigate();
  const [displayedText, setDisplayedText] = useState('');
  const [showButton, setShowButton] = useState(false);
  
  const fullText = `Dear Aishwarya,\n\nI couldn't just say happy birthday in a normal way. You deserve something as unique and beautiful as you are.\n\nThank you for being such an amazing old friend. For all the wonderful memories, the endless conversations, and for just being you. You bring so much light and joy to everyone around you.\n\nOn this special day, I wish you endless happiness, beautiful success, perfect health, profound peace, and a year filled with laughter and amazing adventures.\n\nI am so excited to celebrate this day with you. Get ready, because the surprise has just begun...\n\nWith lots of love, ❤️`;

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedText(fullText.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
        setTimeout(() => setShowButton(true), 1000);
      }
    }, 40); // Adjust typing speed here

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <motion.div 
      className="min-h-screen bg-[#1a0b12] flex flex-col items-center justify-center p-6 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      {/* Soft gradient background overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />

      <motion.div 
        className="glass-panel max-w-3xl w-full p-8 md:p-12 rounded-3xl relative z-10"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-dark px-4 py-2 rounded-full border border-primary/30">
          <span className="text-3xl">💌</span>
        </div>
        
        <p className="font-handwriting text-2xl md:text-4xl text-light whitespace-pre-wrap leading-relaxed tracking-wide min-h-[300px]">
          {displayedText}
          <motion.span 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-2 h-6 md:h-8 bg-primary ml-1 align-middle"
          />
        </p>
      </motion.div>

      {showButton && (
        <motion.button
          onClick={() => navigate('/playground')}
          className="mt-12 px-10 py-3 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-full font-display tracking-widest uppercase text-sm font-bold transition-all duration-300 shadow-[0_0_15px_rgba(255,75,114,0.3)] hover:shadow-[0_0_25px_rgba(255,75,114,0.6)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Continue the Journey
        </motion.button>
      )}
    </motion.div>
  );
};

export default LetterPage;
