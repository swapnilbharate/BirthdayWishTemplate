import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useMusic } from '../context/MusicContext';
import { useEffect, useState } from 'react';

const LandingPage = () => {
  const navigate = useNavigate();
  const { togglePlay, isPlaying } = useMusic();
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Generate random particles (stars/sparkles)
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
    setParticles(newParticles);
  }, []);

  const handleBegin = () => {
    if (!isPlaying) {
      togglePlay();
    }
    navigate('/letter');
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-dark via-[#2a0815] to-dark">
      {/* Background Particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bg-white rounded-full opacity-60"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            boxShadow: '0 0 10px rgba(255,255,255,0.8)'
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'easeInOut'
          }}
        />
      ))}

      {/* Main Content */}
      <motion.div 
        className="z-10 text-center px-4 max-w-4xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.p 
          className="text-primary font-handwriting text-3xl md:text-5xl mb-4 tracking-wider"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          28 August
        </motion.p>
        
        <motion.h1 
          className="text-5xl md:text-8xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#ff8da1] to-white mb-8 text-glow pb-2"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 1.5, type: 'spring' }}
        >
          Happy Birthday<br/>Aishwarya
        </motion.h1>

        <motion.div 
          className="glass-panel p-6 md:p-8 rounded-2xl mb-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          <p className="text-lg md:text-xl text-light leading-relaxed font-sans font-light">
            Today isn't just another day. Today is the day someone incredibly special came into this world. 
            Happy Birthday Aishwarya ❤️
          </p>
        </motion.div>

        <motion.button
          onClick={handleBegin}
          className="relative group px-8 py-4 bg-primary text-white font-semibold text-xl rounded-full overflow-hidden shadow-[0_0_20px_rgba(255,75,114,0.6)] animate-pulse-slow"
          whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,75,114,0.8)" }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
        >
          <span className="relative z-10 font-display tracking-wide">Begin Your Surprise</span>
          <div className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
      </motion.div>

      {/* Floating decorative elements */}
      <motion.div 
        className="absolute bottom-10 left-10 text-4xl text-primary opacity-50 blur-[2px]"
        animate={{ y: [0, -20, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
      >
        🎈
      </motion.div>
      <motion.div 
        className="absolute top-20 right-20 text-5xl text-secondary opacity-40 blur-[1px]"
        animate={{ y: [0, 30, 0], rotate: [0, -15, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        💝
      </motion.div>
    </div>
  );
};

export default LandingPage;
