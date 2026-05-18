import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { Sparkles, MoveRight, CheckCircle2 } from 'lucide-react';
import Orb from './Orb';

// High-quality placeholder images of people
const IMAGES = [
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&q=80",
  "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=400&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&q=80",
];

const COLORS = ['bg-[#8E9E82]', 'bg-[#C2714F]', 'bg-[#6B7A8F]', 'bg-[#E8B042]'];

export default function HeroSection() {
  const [isJoined, setIsJoined] = useState(false);
  const [nodes, setNodes] = useState([]);

  // Mouse Parallax Setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    // Generate 24 floating avatars to fill the entire screen
    const sizes = ["w-12 h-12", "w-16 h-16", "w-20 h-20", "w-28 h-28"];
    
    setNodes(Array.from({ length: 24 }).map((_, i) => ({
      id: `hero-node-${i}`,
      imgSrc: IMAGES[i % IMAGES.length],
      color: COLORS[i % COLORS.length],
      // Spread randomly across the ENTIRE screen
      top: `${Math.random() * 90 + 5}%`,
      left: `${Math.random() * 90 + 5}%`,
      size: sizes[Math.floor(Math.random() * sizes.length)],
      // Foreground vs Background depth
      isForeground: Math.random() > 0.5,
      blur: Math.random() > 0.7 ? "blur-[3px] opacity-60" : "opacity-100", 
      moveX: [0, Math.random() * 100 - 50, 0],
      moveY: [0, Math.random() * 100 - 50, 0],
      duration: Math.random() * 8 + 8,
    })));

    // Mouse movement listener for parallax
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 40; // Max 40px shift
      const y = (e.clientY / window.innerHeight - 0.5) * 40;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#F5F1E7]">
      
      {/* --- AMBIENT GLOWS --- */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div 
          className="absolute top-[10%] right-[10%] w-[40vw] h-[40vw] bg-[#C2714F]/15 rounded-full blur-[120px]"
          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-[10%] left-[10%] w-[50vw] h-[50vw] bg-[#E8B042]/15 rounded-full blur-[140px]"
          animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        />
      </div>

      {/* --- LIVING CONSTELLATION (The Background Orbs) --- */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        {!isJoined ? (
          // SCATTERED STATE
          nodes.map((node) => (
            <motion.div
              key={node.id}
              className={`absolute ${node.blur}`}
              style={{ 
                top: node.top, 
                left: node.left,
                // Apply parallax to foreground elements more strongly
                x: node.isForeground ? springX : 0,
                y: node.isForeground ? springY : 0,
              }}
              animate={{ y: node.moveY, x: node.moveX }}
              transition={{ duration: node.duration, repeat: Infinity, ease: "easeInOut" }}
            >
              <Orb imgSrc={node.imgSrc} color={node.color} size={node.size} layoutId={node.id} />
            </motion.div>
          ))
        ) : (
          // THE MAGNETIZED CIRCLE STATE
          <div className="absolute inset-0 flex items-center justify-center">
            
            {/* The Massive Connecting Ring */}
            <motion.div 
              className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] border-[3px] border-white/60 rounded-full shadow-[0_0_80px_rgba(255,255,255,0.8)] backdrop-blur-sm bg-white/10"
              initial={{ scale: 0, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              transition={{ type: "spring", damping: 20, delay: 0.2 }}
            />

            {/* Glowing Core */}
            <motion.div 
              className="absolute w-32 h-32 bg-[#C2714F] rounded-full blur-[60px] opacity-60"
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5 }}
            />

            <motion.div 
              className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ duration: 1.5, type: "spring", bounce: 0.3 }}
            >
              {/* Top 8 Avatars form the perfect circle */}
              {nodes.slice(0, 8).map((node, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const radius = window.innerWidth < 768 ? 150 : 250;
                return (
                  <motion.div
                    key={node.id}
                    className="absolute"
                    style={{ 
                      top: `calc(50% + ${Math.sin(angle) * radius}px - 40px)`, 
                      left: `calc(50% + ${Math.cos(angle) * radius}px - 40px)` 
                    }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  >
                    {/* Counter-rotate image so it stays upright */}
                    <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
                      <Orb imgSrc={node.imgSrc} color={node.color} size="w-20 h-20 md:w-24 md:h-24" layoutId={node.id} />
                    </motion.div>
                  </motion.div>
                )
              })}

              {/* Center Success Text */}
              <motion.div 
                className="absolute text-center z-30"
                initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }}
              >
                <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full flex flex-col items-center shadow-2xl border-2 border-white">
                  <CheckCircle2 size={32} className="text-[#8E9E82] mb-1" />
                  <span className="text-gray-900 font-black text-xl tracking-widest uppercase">Circle Found</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </div>

      {/* --- THE MASSIVE GLASS HERO CARD --- */}
      <AnimatePresence>
        {!isJoined && (
          <motion.div 
            exit={{ x: "-100vw", opacity: 0, rotate: -10 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0 }}
            className="absolute z-20 top-1/2 left-4 md:left-12 lg:left-24 -translate-y-1/2 w-[calc(100%-2rem)] max-w-2xl bg-white/40 backdrop-blur-2xl border-[3px] border-white shadow-[0_30px_60px_rgba(0,0,0,0.1)] rounded-[3rem] p-8 md:p-12 lg:p-16 overflow-hidden"
          >
            {/* Glossy inner shine on the card */}
            <div className="absolute top-0 left-[-50%] w-[100%] h-[200%] bg-gradient-to-r from-transparent via-white/50 to-transparent rotate-45 pointer-events-none" />

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/80 border border-white shadow-sm">
              <Sparkles size={14} className="text-[#C2714F]" />
              <span className="text-[#C2714F] font-black tracking-widest uppercase text-xs">
                Welcome to RoseBuddies
              </span>
            </div>
            
            {/* Headline */}
            <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-black tracking-tighter text-gray-900 mb-6 leading-[1.05]">
              Stop drifting.<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C2714F] to-[#E8B042]">
                Find your circle.
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-10 font-medium leading-relaxed">
              The stunning, curated way to meet your 5 new best friends in the real world. Say goodbye to awkward networking.
            </p>
            
            {/* Heavy Physical CTA Button */}
            <motion.button
              onClick={() => setIsJoined(true)}
              className="group relative w-full md:w-auto overflow-hidden px-12 py-6 rounded-full text-white font-black text-xl bg-[#C2714F] shadow-[inset_0_-5px_10px_rgba(0,0,0,0.2),0_15px_30px_rgba(194,113,79,0.4)] hover:shadow-[inset_0_-2px_5px_rgba(0,0,0,0.2),0_25px_40px_rgba(194,113,79,0.5)] transition-all flex items-center justify-center gap-4"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
              <span className="relative z-10">Bring us together</span>
              <MoveRight className="relative z-10 group-hover:translate-x-2 transition-transform" />
            </motion.button>

          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}