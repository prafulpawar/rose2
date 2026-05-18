import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, ArrowRight, Sparkles } from 'lucide-react'; // Removed Instagram and Twitter
import Orb from './Orb';

const ORB_COLORS = ['bg-[#8E9E82]', 'bg-[#C2714F]', 'bg-[#6B7A8F]', 'bg-[#E8B042]'];

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [typingOrbs, setTypingOrbs] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const inputRef = useRef(null);

  // Spawns a physical orb every time the user types a letter
  const handleType = (e) => {
    setEmail(e.target.value);
    if (e.target.value.length > email.length) {
      const newOrb = { 
        id: Date.now(), 
        color: ORB_COLORS[Math.floor(Math.random() * ORB_COLORS.length)],
        // Random starting X position above the input box
        xOffset: (Math.random() - 0.5) * 400 
      };
      setTypingOrbs(prev => [...prev, newOrb]);
      
      // Cleanup orb after animation
      setTimeout(() => {
        setTypingOrbs(prev => prev.filter(o => o.id !== newOrb.id));
      }, 1500);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <footer className="relative w-full min-h-[90vh] flex flex-col lg:flex-row bg-[#F5F1E7] overflow-hidden border-t-2 border-gray-200">
      
      {/* =========================================
          LEFT SIDE: THE MANIFESTO & LINKS
          ========================================= */}
      <div className="w-full lg:w-1/2 p-10 md:p-16 lg:p-24 flex flex-col justify-between relative z-20">
        
        <div>
          {/* Brand Identity */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-6 h-6 rounded-full bg-[#C2714F] animate-pulse shadow-[0_0_15px_rgba(194,113,79,0.5)]" />
            <span className="font-black text-2xl text-gray-900 tracking-widest uppercase">RoseBuddies</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight mb-8">
            Adulthood shouldn't <br className="hidden md:block" />
            be a <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C2714F] to-[#E8B042]">solo mission.</span>
          </h2>

          <p className="text-xl text-gray-600 font-medium max-w-md leading-relaxed mb-12">
            We are on a mission to cure the modern loneliness epidemic. No endless swiping, no awkward mixers. Just curated, real-world connection.
          </p>
        </div>

        {/* Footer Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-lg">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Company</span>
            <a href="#" className="font-bold text-gray-700 hover:text-[#C2714F] transition-colors">Our Story</a>
            <a href="#" className="font-bold text-gray-700 hover:text-[#C2714F] transition-colors">The Algorithm</a>
            <a href="#" className="font-bold text-gray-700 hover:text-[#C2714F] transition-colors">Safety</a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Legal</span>
            <a href="#" className="font-bold text-gray-700 hover:text-[#C2714F] transition-colors">Privacy</a>
            <a href="#" className="font-bold text-gray-700 hover:text-[#C2714F] transition-colors">Terms</a>
            <a href="#" className="font-bold text-gray-700 hover:text-[#C2714F] transition-colors">Code of Conduct</a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Social</span>
            <a href="#" className="flex items-center gap-2 font-bold text-gray-700 hover:text-[#C2714F] transition-colors">Instagram</a>
            <a href="#" className="flex items-center gap-2 font-bold text-gray-700 hover:text-[#C2714F] transition-colors">X (Twitter)</a>
            <a href="#" className="flex items-center gap-2 font-bold text-gray-700 hover:text-[#C2714F] transition-colors"><Mail size={16}/> Contact</a>
          </div>
        </div>

        <div className="mt-16 text-sm font-bold text-gray-400">
          © {new Date().getFullYear()} RoseBuddies. Built for real life.
        </div>
      </div>

      {/* =========================================
          RIGHT SIDE: THE GRAVITY WELL
          ========================================= */}
      <div className="w-full lg:w-1/2 p-10 md:p-16 lg:p-24 bg-[#EAE8E3] relative flex flex-col items-center justify-center overflow-hidden border-t md:border-t-0 md:border-l border-white/50 shadow-[inset_20px_0_40px_rgba(0,0,0,0.02)]">
        
        {/* Ambient Glow inside the well */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40vw] h-[40vw] bg-[#8E9E82]/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-20 w-full max-w-md mx-auto flex flex-col items-center">
          
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form 
                key="form"
                exit={{ y: -50, opacity: 0, scale: 0.9 }}
                className="w-full flex flex-col"
                onSubmit={handleSubmit}
              >
                <div className="mb-8 flex items-center gap-2 text-[#8E9E82] font-bold uppercase tracking-widest text-sm bg-white/60 w-fit px-4 py-2 rounded-full backdrop-blur-md border border-white">
                  <Sparkles size={16} /> Launching Soon
                </div>

                <h3 className="text-4xl font-black text-gray-900 mb-4">Secure your spot.</h3>
                <p className="text-gray-600 font-medium mb-12">The first cohorts in your city are filling up fast. Drop your email to get early access.</p>
                
                <div className="relative w-full" ref={inputRef}>
                  
                  {/* Physical Orbs falling down the right column as you type */}
                  {typingOrbs.map(orb => (
                    <motion.div
                      key={orb.id}
                      className="absolute z-30 pointer-events-none top-[-200px] left-1/2"
                      initial={{ y: 0, x: orb.xOffset, opacity: 1, scale: 1 }}
                      animate={{ y: 240, x: orb.xOffset * 0.1, opacity: 0, scale: 0.5 }}
                      transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
                    >
                      <Orb color={orb.color} size="w-6 h-6 border-[2px] border-white" />
                    </motion.div>
                  ))}

                  <div className="relative flex items-center">
                    <input
                      type="email"
                      value={email}
                      onChange={handleType}
                      placeholder="Enter your email address"
                      className="w-full h-20 pl-8 pr-28 rounded-[1.5rem] text-lg outline-none bg-white/70 backdrop-blur-xl text-gray-900 placeholder-gray-400 border-[3px] border-white shadow-[inset_0_0_20px_rgba(0,0,0,0.02),0_20px_40px_rgba(0,0,0,0.05)] focus:border-[#8E9E82] transition-colors relative z-20"
                      required
                    />
                    <button 
                      type="submit"
                      className="absolute right-2 z-30 h-16 w-16 md:w-24 rounded-[1.2rem] bg-gray-900 text-white font-black text-lg shadow-[0_10px_20px_rgba(0,0,0,0.2)] hover:bg-[#8E9E82] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 overflow-hidden group"
                    >
                      <span className="hidden md:block">Join</span>
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.form>

            ) : (

              <motion.div 
                key="success"
                initial={{ y: 50, opacity: 0, scale: 0.9 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                className="w-full px-10 py-12 rounded-[2rem] bg-[#8E9E82] text-white flex flex-col items-start shadow-[0_30px_60px_rgba(142,158,130,0.4)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[40px] pointer-events-none -translate-y-1/2 translate-x-1/4" />
                
                <motion.div animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }} transition={{ duration: 0.6, delay: 0.2 }} className="text-5xl mb-6 bg-white/20 w-16 h-16 flex items-center justify-center rounded-2xl border border-white/30">
                  ✌️
                </motion.div>
                
                <h3 className="text-3xl font-black mb-3">You're on the list.</h3>
                <p className="text-white/90 font-medium text-lg leading-relaxed">
                  Keep an eye on your inbox. We'll reach out the moment a circle opens up in your neighborhood.
                </p>
              </motion.div>

            )}
          </AnimatePresence>
        </div>
      </div>
    </footer>
  );
}