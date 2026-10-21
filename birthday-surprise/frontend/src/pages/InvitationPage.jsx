import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';

const InvitationPage = () => {
  const navigate = useNavigate();
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const containerRef = useRef(null);

  const handleNoHover = () => {
    if (isAccepted) return;
    if (containerRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const maxX = container.width - 100; // rough button width
      const maxY = container.height - 50; // rough button height
      
      const newX = Math.random() * maxX - maxX/2;
      const newY = Math.random() * maxY - maxY/2;
      
      setNoPosition({ x: newX, y: newY });
    }
  };

  const handleYesClick = () => {
    setIsAccepted(true);
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4b72', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4b72', '#ffffff']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      } else {
        setTimeout(() => navigate('/book'), 2000);
      }
    };
    frame();
  };

  return (
    <div 
      className="min-h-screen bg-dark flex flex-col items-center justify-center p-4 relative overflow-hidden"
      ref={containerRef}
    >
      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="question"
            className="text-center z-10"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-12 text-glow">
              Will you celebrate this<br/>birthday with me?
            </h2>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 relative h-32">
              <motion.button
                onClick={handleYesClick}
                className="px-10 py-4 bg-primary text-white font-bold rounded-full text-xl shadow-[0_0_20px_rgba(255,75,114,0.6)] hover:shadow-[0_0_40px_rgba(255,75,114,0.8)] border border-primary/50"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                YES! ❤️
              </motion.button>

              <motion.button
                onMouseEnter={handleNoHover}
                onClick={handleNoHover} // For mobile taps
                animate={{ x: noPosition.x, y: noPosition.y }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="absolute sm:relative px-10 py-4 bg-gray-800 text-gray-300 font-bold rounded-full text-xl border border-gray-700"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebration"
            className="text-center z-10"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-4 text-glow">
              Yay! ❤️
            </h2>
            <p className="text-2xl text-primary font-handwriting">
              I knew you'd say YES!
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InvitationPage;
