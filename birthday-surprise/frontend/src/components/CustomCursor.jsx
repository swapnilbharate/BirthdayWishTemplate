import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [trails, setTrails] = useState([]);

  useEffect(() => {
    const mouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });

      // Add trail effect
      if (Math.random() > 0.6) {
        setTrails((prev) => [
          ...prev,
          { x: e.clientX, y: e.clientY, id: Date.now() }
        ].slice(-10)); // Keep only last 10 trails
      }
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName.toLowerCase() === 'button' || e.target.tagName.toLowerCase() === 'a' || e.target.closest('button') || e.target.closest('a')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', mouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', mouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Remove trails after animation
  useEffect(() => {
    if (trails.length > 0) {
      const timer = setTimeout(() => {
        setTrails((prev) => prev.slice(1));
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [trails]);

  const variants = {
    default: {
      x: mousePosition.x - 16,
      y: mousePosition.y - 16,
      scale: 1,
      opacity: 1
    },
    hover: {
      x: mousePosition.x - 24,
      y: mousePosition.y - 24,
      scale: 1.5,
      opacity: 0.8,
      backgroundColor: 'rgba(255, 75, 114, 0.4)'
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[9999] flex items-center justify-center border-2 border-primary bg-primary/20 backdrop-blur-sm shadow-[0_0_15px_rgba(255,75,114,0.5)]"
        variants={variants}
        animate={isHovering ? 'hover' : 'default'}
        transition={{ type: 'tween', ease: 'backOut', duration: 0.15 }}
      >
        <span className="text-primary text-xs">❤</span>
      </motion.div>

      {trails.map((trail) => (
        <motion.div
          key={trail.id}
          className="fixed top-0 left-0 text-primary pointer-events-none z-[9998]"
          initial={{ opacity: 0.8, scale: 0.5, x: trail.x, y: trail.y }}
          animate={{ opacity: 0, scale: 1.5, y: trail.y - 20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          ❤
        </motion.div>
      ))}
    </>
  );
};

export default CustomCursor;
