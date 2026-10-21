import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const GalleryPage = () => {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState(null);

  // Using placeholders for photos. In a real app, replace with actual asset paths.
  const memories = [
    { id: 1, title: 'College Days', desc: 'The best moments spent together.', color: 'from-pink-500 to-rose-500' },
    { id: 2, title: 'Crazy Trip', desc: 'That time we got lost.', color: 'from-purple-500 to-indigo-500' },
    { id: 3, title: 'Foodies', desc: 'Always eating something delicious.', color: 'from-orange-500 to-red-500' },
    { id: 4, title: 'Late Night Talks', desc: 'Conversations that lasted till 3 AM.', color: 'from-blue-500 to-cyan-500' },
    { id: 5, title: 'Birthday Bash', desc: 'Last year’s crazy celebration.', color: 'from-emerald-500 to-teal-500' },
    { id: 6, title: 'Just Us', desc: 'A perfect selfie.', color: 'from-fuchsia-500 to-pink-500' },
  ];

  return (
    <motion.div 
      className="min-h-screen bg-dark py-20 px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-primary to-white"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          Our Beautiful Memories
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memories.map((item, index) => (
            <motion.div
              key={item.id}
              layoutId={`card-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className={`h-64 rounded-2xl cursor-pointer overflow-hidden relative shadow-lg bg-gradient-to-br ${item.color} group p-1`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="absolute inset-1 bg-dark/80 backdrop-blur-sm rounded-xl flex flex-col justify-center items-center p-6 text-center border border-white/10 group-hover:bg-dark/60 transition-colors">
                <h3 className="text-2xl font-handwriting text-white mb-2">{item.title}</h3>
                <p className="text-light/70 text-sm font-sans opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                  {item.desc}
                </p>
                <div className="absolute top-4 right-4 text-white/30 group-hover:text-white/80">
                  🔍
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <button
            onClick={() => navigate('/invitation')}
            className="px-8 py-3 bg-white text-dark rounded-full font-bold hover:bg-primary hover:text-white transition-colors shadow-[0_0_15px_rgba(255,255,255,0.2)]"
          >
            I have a question...
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedId && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedId(null)}
          >
            {memories.filter(m => m.id === selectedId).map(item => (
              <motion.div
                key={item.id}
                layoutId={`card-${item.id}`}
                className={`w-full max-w-2xl aspect-[4/3] rounded-2xl bg-gradient-to-br ${item.color} p-1`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-full h-full bg-dark rounded-xl flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                  {/* Decorative background element */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-20 blur-3xl rounded-full`} />
                  
                  <h3 className="text-5xl font-handwriting text-white mb-4 z-10">{item.title}</h3>
                  <p className="text-xl text-light/90 font-sans z-10">{item.desc}</p>
                  
                  <button 
                    className="absolute top-4 right-4 text-white/50 hover:text-white text-2xl z-10"
                    onClick={() => setSelectedId(null)}
                  >
                    ✕
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default GalleryPage;
