import { motion } from 'framer-motion';
import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { useMusic } from '../context/MusicContext';

const CelebrationPage = () => {
  const { isPlaying, togglePlay } = useMusic();

  useEffect(() => {
    if (!isPlaying) togglePlay();

    const duration = 15 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff4b72', '#ff8da1', '#ffffff', '#ffd700']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff4b72', '#ff8da1', '#ffffff', '#ffd700']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MCIgaGVpZ2h0PSI1MCI+CiAgPGNpcmNsZSBjeD0iMjUiIGN5PSIyNSIgcj0iMiIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpIiAvPgo8L3N2Zz4=')] opacity-50" />
      
      <motion.div 
        className="z-10 text-center max-w-3xl glass-panel p-10 rounded-3xl border border-primary/30"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, type: 'spring' }}
      >
        <motion.h1 
          className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-[#ffd700] to-[#ff8da1] mb-8 text-glow pb-2"
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          See You Soon! 🎉
        </motion.h1>

        <p className="text-xl md:text-2xl font-sans font-light text-white/90 leading-relaxed mb-12">
          Wishing you endless happiness, perfect health, profound peace, lots of love, and beautiful memories. 
          Thank you for being such an amazing old friend.
        </p>

        <div className="mt-12 text-primary font-handwriting text-3xl">
          Made Especially For Aishwarya ❤️ By Swapnil
        </div>
      </motion.div>
    </div>
  );
};

export default CelebrationPage;
