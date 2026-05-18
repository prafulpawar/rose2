import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Ticket, ChevronDown, Check, X, MoveRight, Coffee, BrainCircuit, CalendarCheck, HeartHandshake } from 'lucide-react';

export default function PricingSection() {
  const [isOpen, setIsOpen] = useState(false);
  const constraintsRef = useRef(null);

  const LINE_ITEMS = [
    { name: "Algorithmic Matchmaking", cost: "$15", icon: <BrainCircuit size={16} /> },
    { name: "First Round of Coffee/Drinks", cost: "$20", icon: <Coffee size={16} /> },
    { name: "4 Curated Venue Bookings", cost: "$25", icon: <CalendarCheck size={16} /> },
    { name: "Dedicated Local Host", cost: "$29", icon: <HeartHandshake size={16} /> },
  ];

  return (
    <section ref={constraintsRef} className="relative w-full min-h-screen py-32 flex flex-col items-center justify-center bg-[#2A2A2A] overflow-hidden">
      
      {/* Ambient Dark Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#C2714F]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* --- HEADER --- */}
      <div className="text-center mb-12 z-20 px-4 text-white">
        <h2 className="text-4xl md:text-5xl font-black leading-tight mb-4 tracking-tight">
          One flat fee. <br className="md:hidden"/> Zero hidden costs.
        </h2>
        <p className="text-lg text-gray-400 font-medium max-w-lg mx-auto">
          Stop wasting $100+ on a single bad date. Invest in a 4-week journey guaranteed to expand your circle.
        </p>
        
        {/* Interactive Hint */}
        <div className="mt-8 flex items-center justify-center gap-3 text-[#C2714F] font-bold uppercase tracking-widest text-xs animate-pulse">
          Grab, Drag, or Tap <MoveRight size={16} />
        </div>
      </div>

      {/* --- THE INTERACTIVE TICKET --- */}
      <motion.div 
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.2}
        whileDrag={{ scale: 1.05, rotate: 2, zIndex: 50, cursor: "grabbing" }}
        layout
        className="relative z-30 w-full max-w-sm mx-4 cursor-grab active:cursor-grabbing"
      >
        {/* Top Stub (Always Visible) */}
        <motion.div 
          layout
          className="bg-[#F5F1E7] rounded-t-[2rem] p-8 shadow-[0_20px_40px_rgba(0,0,0,0.3)] border-b-2 border-dashed border-gray-300 relative z-20"
        >
          {/* Ticket Cutouts */}
          <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-[#2A2A2A] rounded-full" />
          <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-[#2A2A2A] rounded-full" />

          <div className="flex justify-between items-start mb-2">
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-1">Entry For 1</span>
              <h3 className="text-2xl font-black text-gray-900">4-Week Cohort</h3>
            </div>
            <div className="text-right">
              <span className="text-4xl font-black text-[#C2714F]">$89</span>
            </div>
          </div>
          
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full mt-6 py-3 rounded-full bg-white border-2 border-gray-200 text-gray-900 font-bold text-sm hover:border-[#C2714F] transition-colors flex items-center justify-center gap-2"
          >
            {isOpen ? <X size={16} /> : <ChevronDown size={16} />}
            {isOpen ? "Close Breakdown" : "Itemize Cost"}
          </button>
        </motion.div>

        {/* The Dropping Receipt (Hidden by default) */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0, y: -20 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="bg-white rounded-b-[2rem] px-8 py-6 shadow-[0_30px_60px_rgba(0,0,0,0.4)] relative z-10 overflow-hidden"
            >
              <div className="space-y-4 mb-6">
                {LINE_ITEMS.map((item, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3 text-gray-600 font-medium text-sm group-hover:text-gray-900 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 group-hover:bg-[#C2714F] group-hover:text-white transition-colors">
                        {item.icon}
                      </div>
                      {item.name}
                    </div>
                    <span className="font-bold text-gray-900">{item.cost}</span>
                  </motion.div>
                ))}
              </div>

              {/* Zig-Zag Receipt Bottom (CSS Trick) */}
              <div className="absolute bottom-0 left-0 w-full h-3 bg-[linear-gradient(-45deg,transparent_33.33%,#ffffff_33.33%,#ffffff_66.66%,transparent_66.66%),linear-gradient(45deg,transparent_33.33%,#ffffff_33.33%,#ffffff_66.66%,transparent_66.66%)] bg-[length:12px_24px] rotate-180 drop-shadow-[0_-5px_5px_rgba(0,0,0,0.05)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Button (Anchored to bottom) */}
        <motion.button 
          layout
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[90%] py-5 rounded-full bg-[#C2714F] text-white font-black text-lg hover:scale-105 active:scale-95 transition-transform flex items-center justify-center gap-2 shadow-[0_15px_30px_rgba(194,113,79,0.4)] z-30"
        >
          <Ticket size={20} /> Claim Your Spot
        </motion.button>
      </motion.div>

    </section>
  );
}