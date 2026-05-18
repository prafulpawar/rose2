import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Orb from './Orb';

// High-quality Unsplash images representing isolated scenarios
const PROBLEMS = [
  {
    id: "remote",
    title: "Remote Work",
    subtitle: "Screens aren't people.",
    img: "https://images.unsplash.com/photo-1593642532744-d377ab507dc8?w=400&q=80", 
    color: "bg-[#E8B042]", // Mustard
    noise: ["Zoom fatigue", "Muted", "Wi-Fi dropped", "8 hours alone"]
  },
  {
    id: "new-city",
    title: "New to the City",
    subtitle: "Starting from zero.",
    img: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&q=80", 
    color: "bg-[#8E9E82]", // Sage
    noise: ["Table for one?", "Lost in transit", "Who do I call?", "No plans"]
  },
  {
    id: "app-fatigue",
    title: "App Fatigue",
    subtitle: "Endless swiping.",
    img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&q=80", 
    color: "bg-[#C2714F]", // Terracotta
    noise: ["Ghosted", "No new matches", "Left on read", "Delete app"]
  }
];

export default function ProblemSection() {
  const [isFreed, setIsFreed] = useState(false);
  const [backgroundDots, setBackgroundDots] = useState([]);

  // Generate random background dots to fill the "empty" space
  useEffect(() => {
    setBackgroundDots(Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      delay: Math.random() * 2,
      size: Math.random() > 0.5 ? 'w-2 h-2' : 'w-4 h-4',
    })));
  }, []);

  return (
    <section 
      className={`relative w-full min-h-screen flex flex-col items-center justify-center py-24 overflow-hidden transition-colors duration-1000 ${isFreed ? 'bg-[#F5F1E7]' : 'bg-[#E5E7EB]'}`}
    >
      {/* --- AMBIENT BACKGROUND --- */}
      {/* Cold spotlight when trapped, warm bloom when freed */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none blur-[120px]"
        initial={{ width: "40vw", height: "40vw", backgroundColor: "rgba(255,255,255,0.4)" }}
        animate={isFreed ? { 
          width: "80vw", height: "80vw", backgroundColor: "rgba(194, 113, 79, 0.3)" // Warm Terracotta bloom
        } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />

      {/* Floating Background "Lost" Dots */}
      <AnimatePresence>
        {!isFreed && backgroundDots.map(dot => (
          <motion.div
            key={`bg-dot-${dot.id}`}
            className={`absolute rounded-full bg-slate-400/30 ${dot.size}`}
            style={{ left: dot.left, top: dot.top }}
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.5, 0.2] }}
            transition={{ duration: 4, repeat: Infinity, delay: dot.delay }}
            exit={{ y: "100vh", opacity: 0, transition: { duration: 1, delay: Math.random() * 0.5 } }} // Fall away when freed
          />
        ))}
      </AnimatePresence>


      {/* --- HEADER TEXT --- */}
      <div className="relative z-30 text-center mb-12 px-4 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {!isFreed ? (
            <motion.div key="trapped-title" exit={{ opacity: 0, y: -20 }}>
              <h2 className="text-5xl md:text-7xl font-black text-gray-800 tracking-tighter mb-6 leading-tight drop-shadow-sm">
                Adulthood is <br className="md:hidden"/>
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-gray-500 to-gray-400">crowded, but lonely.</span>
              </h2>
            </motion.div>
          ) : (
            <motion.div key="freed-title" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
              <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-4 leading-tight">
                Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C2714F] to-[#E8B042]">real connection.</span>
              </h2>
              <p className="text-2xl text-gray-600 font-medium">Your circle is waiting for you.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>


      {/* --- MASSIVE COLUMNS & NOISE --- */}
      <div className="relative w-full max-w-7xl h-[600px] flex items-center justify-center gap-4 md:gap-10 px-4 z-20">
        
        {PROBLEMS.map((item, i) => (
          <div key={item.id} className="relative flex-1 h-full flex items-center justify-center max-w-[350px]">
            
            {/* FLOATING NOISE CARDS (Fills the empty space) */}
            <AnimatePresence>
              {!isFreed && item.noise.map((word, noiseIndex) => (
                <motion.div
                  key={`${item.id}-noise-${noiseIndex}`}
                  className="absolute px-4 py-2 bg-white/60 backdrop-blur-md rounded-xl text-gray-500 font-bold text-sm shadow-[0_8px_16px_rgba(0,0,0,0.05)] border border-white whitespace-nowrap pointer-events-none"
                  initial={{ 
                    x: (noiseIndex % 2 === 0 ? -1 : 1) * (Math.random() * 50 + 60), 
                    y: (noiseIndex - 1.5) * 120,
                    rotate: (Math.random() - 0.5) * 20
                  }}
                  animate={{ 
                    y: [(noiseIndex - 1.5) * 120, (noiseIndex - 1.5) * 120 - 15, (noiseIndex - 1.5) * 120],
                  }}
                  transition={{ duration: 3 + noiseIndex, repeat: Infinity, ease: "easeInOut" }}
                  exit={{ 
                    y: "150vh", // Blasted downward
                    rotate: (Math.random() - 0.5) * 90,
                    opacity: 0,
                  }}
                >
                  {word}
                </motion.div>
              ))}
            </AnimatePresence>

            {/* THE GLASS MONOLITH (The trap) */}
            <AnimatePresence>
              {!isFreed && (
                <motion.div
                  className="absolute inset-0 border-4 border-white/50 rounded-[2.5rem] flex flex-col items-center justify-between py-12 shadow-[inset_-4px_-4px_10px_rgba(0,0,0,0.05),inset_4px_4px_10px_rgba(255,255,255,0.9),0_30px_60px_rgba(0,0,0,0.1)] backdrop-blur-2xl bg-white/20 z-20 overflow-hidden"
                  exit={{ 
                    y: "150vh", 
                    opacity: 0, 
                    rotate: (i === 1 ? -5 : 5), 
                    scale: 0.9 
                  }}
                  transition={{ type: "spring", stiffness: 50, damping: 15, mass: 2, delay: i * 0.1 }}
                >
                  {/* Glare effect */}
                  <div className="absolute top-0 left-[-50%] w-[100%] h-[200%] bg-gradient-to-r from-transparent via-white/40 to-transparent rotate-45 pointer-events-none animate-[shimmer_3s_infinite]" />
                  
                  <div className="text-center px-4 relative z-10">
                    <h3 className="text-3xl font-black text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{item.subtitle}</p>
                  </div>

                  <div className="text-center pb-8 opacity-40 text-sm font-medium text-gray-600">
                    Trapped
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* THE AVATAR (Inside the box, then freed) */}
            <motion.div
              layout
              className="z-30 relative"
              animate={isFreed ? {
                // When freed: Swoop to center, grow massive
                x: i === 0 ? 140 : i === 2 ? -140 : 0, 
                y: 0,
                scale: 1.5,
                zIndex: 40
              } : { 
                // When trapped: claustrophobic bumping inside the box
                y: [0, -50, 30, -20, 0], 
                x: [0, 20, -20, 10, 0],
                scale: 1,
                zIndex: 10
              }}
              transition={
                isFreed 
                  ? { type: "spring", stiffness: 80, damping: 12, mass: 1, delay: 0.2 } 
                  : { duration: 5, repeat: Infinity, delay: i * 0.5, ease: "easeInOut" }
              }
            >
              <Orb 
                imgSrc={item.img} 
                color={item.color} 
                size="w-28 h-28 md:w-32 md:h-32" // Massive orbs
                className={isFreed ? `shadow-[0_20px_50px_rgba(0,0,0,0.3)] border-[4px] border-white` : "border-[3px] border-white/60 grayscale-[40%] opacity-90"} 
              />
              
              {/* Vibrant Glow behind the avatars when freed */}
              <AnimatePresence>
                {isFreed && (
                  <motion.div 
                    className={`absolute inset-0 rounded-full blur-2xl -z-10 ${item.color} opacity-60`}
                    initial={{ scale: 0 }} animate={{ scale: 1.8 }} transition={{ delay: 0.6 }}
                  />
                )}
              </AnimatePresence>
            </motion.div>

          </div>
        ))}
      </div>


      {/* --- INTERACTIVE CTA BUTTON --- */}
      <div className="relative z-40 mt-12 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isFreed && (
            <motion.button
              exit={{ opacity: 0, scale: 0, y: 50 }}
              onClick={() => setIsFreed(true)}
              className="group relative px-12 py-6 rounded-full bg-gray-900 text-white text-xl font-bold overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:scale-105 active:scale-95 transition-transform"
            >
              <span className="relative z-10 flex items-center gap-3">
                Break the cycle 
                <span className="block w-8 h-8 rounded-full bg-white text-gray-900 flex items-center justify-center text-lg group-hover:rotate-90 transition-transform">
                  ✦
                </span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 -translate-x-full group-hover:animate-[shimmer_2s_infinite]" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </section>
  );
}