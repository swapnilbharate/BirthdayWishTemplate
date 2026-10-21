import { useMusic } from '../context/MusicContext';
import { FaPlay, FaPause, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useState } from 'react';

const MusicPlayer = () => {
  const { isPlaying, togglePlay, volume, changeVolume } = useMusic();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div 
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-dark/60 backdrop-blur-md p-3 rounded-full border border-primary/30 shadow-[0_0_15px_rgba(255,75,114,0.2)]"
      initial={{ y: 50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1 }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <button 
        onClick={togglePlay}
        className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary hover:bg-primary/40 transition-colors"
      >
        {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
      </button>

      {isExpanded && (
        <motion.div 
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 100, opacity: 1 }}
          className="flex items-center gap-2 overflow-hidden"
        >
          <button 
            onClick={() => changeVolume(volume === 0 ? 0.5 : 0)}
            className="text-primary hover:text-white transition-colors"
          >
            {volume === 0 ? <FaVolumeMute /> : <FaVolumeUp />}
          </button>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => changeVolume(parseFloat(e.target.value))}
            className="w-16 accent-primary"
          />
        </motion.div>
      )}
      
      {isPlaying && !isExpanded && (
        <div className="flex gap-1 items-end h-4 ml-1">
          {[1,2,3].map((i) => (
            <motion.div 
              key={i}
              className="w-1 bg-primary rounded-t-sm"
              animate={{ height: ['4px', '12px', '4px'] }}
              transition={{ repeat: Infinity, duration: 0.5 + i*0.2, ease: 'easeInOut' }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default MusicPlayer;
