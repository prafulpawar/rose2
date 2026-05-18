import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, UserCheck, MessageSquareHeart } from 'lucide-react';
import Orb from './Orb';

// --- IN-DEPTH CONTENT ---
const SAFETY_PILLARS = [
  {
    icon: <UserCheck size={24} />,
    title: "100% Identity Verified",
    desc: "No catfishing, no bots, no fake personas. Every member undergoes a soft background and identity check before they can join a circle."
  },
  {
    icon: <MessageSquareHeart size={24} />,
    title: "Guided by Local Hosts",
    desc: "First meetups can feel daunting. Our trained community hosts are there to break the ice, facilitate introductions, and ensure everyone feels included."
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Private Feedback Loop",
    desc: "After every event, members submit private vibe checks. Consistently rude or flaky individuals are quietly removed. The community protects itself."
  }
];

// Friendly avatars for the protected circle
const SAFE_CIRCLE = [
  "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
  "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
];

// Negative elements that bounce off
const THREATS = [
  { label: "Flakes", start: { x: -300, y: -200 }, hit: { x: -130, y: -80 }, delay: 0 },
  { label: "Ghosts", start: { x: 300, y: -150 }, hit: { x: 130, y: -60 }, delay: 1.2 },
  { label: "Trolls", start: { x: 0, y: 300 }, hit: { x: 0, y: 150 }, delay: 2.5 }
];

export default function SafetySection() {
  return (
    <section className="relative w-full min-h-screen py-32 px-6 md:px-12 flex flex-col items-center justify-center bg-[#F5F1E7] overflow-hidden z-10">
      
      {/* Background aesthetics */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(142,158,130,0.1)_0%,transparent_70%)] pointer-events-none" />

      <div className="w-full max-w-7xl flex flex-col lg:flex-row items-center gap-16 lg:gap-8 z-20">
        
        {/* =========================================
            LEFT SIDE: THE FORCEFIELD ANIMATION
            ========================================= */}
        <div className="w-full lg:w-1/2 flex items-center justify-center h-[500px] relative">
          
          {/* Glowing Aura Behind Dome */}
          <motion.div 
            className="absolute w-[300px] h-[300px] bg-[#8E9E82]/30 rounded-full blur-[80px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* The Safe Circle (Inner Avatars) */}
          <div className="relative z-10 w-48 h-48 flex items-center justify-center">
            {SAFE_CIRCLE.map((img, i) => {
              const angle = (i / 5) * Math.PI * 2;
              const radius = 55;
              return (
                <motion.div
                  key={i}
                  className="absolute"
                  style={{ 
                    top: `calc(50% + ${Math.sin(angle) * radius}px - 24px)`, 
                    left: `calc(50% + ${Math.cos(angle) * radius}px - 24px)` 
                  }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
                >
                  <Orb imgSrc={img} size="w-12 h-12" className="border-[3px] border-white shadow-lg" />
                </motion.div>
              );
            })}
            {/* Center peace icon */}
            <div className="absolute flex items-center justify-center w-12 h-12 bg-white rounded-full shadow-[0_10px_20px_rgba(0,0,0,0.1)] text-[#8E9E82] z-20">
              <ShieldCheck size={24} />
            </div>
          </div>

          {/* The Protective Glass Dome */}
          <motion.div 
            className="absolute w-[280px] h-[280px] rounded-full border-[4px] border-white/60 z-20 shadow-[inset_0_0_40px_rgba(255,255,255,0.8),0_20px_40px_rgba(142,158,130,0.2)] backdrop-blur-[2px] bg-white/10 flex items-center justify-center"
            initial={{ scale: 1.5, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false, margin: "-100px" }}
            transition={{ type: "spring", stiffness: 60, damping: 20 }}
          >
            {/* Subtle rotating sheen on the glass */}
            <motion.div 
              className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/40 to-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
          </motion.div>

          {/* Bouncing Negative Elements */}
          {THREATS.map((threat, i) => (
            <motion.div
              key={i}
              className="absolute z-30 flex flex-col items-center gap-2"
              animate={{
                x: [threat.start.x, threat.hit.x, threat.start.x],
                y: [threat.start.y, threat.hit.y, threat.start.y],
                scale: [0.8, 1, 0.5],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: threat.delay,
                times: [0, 0.4, 1], // Hits the dome at 40% of the animation, then bounces away fading
                ease: "circOut"
              }}
            >
              <div className="px-3 py-1 bg-gray-800/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full">
                {threat.label}
              </div>
              <div className="w-6 h-6 rounded-full bg-gray-400 border-2 border-gray-500 opacity-80" />
            </motion.div>
          ))}
        </div>

        {/* =========================================
            RIGHT SIDE: IN-DEPTH CONTENT
            ========================================= */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          
          <div className="mb-10">
            <span className="text-[#8E9E82] font-bold tracking-widest uppercase text-sm mb-4 block flex items-center gap-2">
              <ShieldCheck size={16} /> Trust & Safety
            </span>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
              Protecting your peace.
            </h2>
            <p className="text-lg text-gray-600 font-medium">
              We do the heavy lifting of vetting and hosting so you can simply show up, relax, and be yourself. 
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {SAFETY_PILLARS.map((pillar, i) => (
              <motion.div 
                key={i}
                className="flex gap-6 p-6 rounded-3xl bg-white border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-shadow"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
              >
                <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[#8E9E82]/10 text-[#8E9E82] flex items-center justify-center">
                  {pillar.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-gray-900 mb-2">{pillar.title}</h3>
                  <p className="text-gray-600 font-medium leading-relaxed text-sm">
                    {pillar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}