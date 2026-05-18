import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Zap, Calendar, Fingerprint, Activity, CheckCircle2 } from 'lucide-react';
import Orb from './Orb';

// --- IN-DEPTH DATA ARCHETYPES ---
const VIBE_PROFILES = [
  {
    id: "sunday",
    title: "Slow Sundays",
    subtitle: "Wellness & Coffee",
    color: "bg-[#8E9E82]", // Sage
    hex: "#8E9E82",
    icon: <Calendar size={20} />,
    tags: ["Morning People", "Bookworms", "Introverted"],
    stats: { battery: "Low-Key", cadence: "Weekly", depth: "Deep Talks" },
    desc: "For those who prefer a 10 AM matcha and a walk through the farmer's market over a loud Friday night out. We match you with people who respect your peace.",
    avatars: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&q=80"
    ]
  },
  {
    id: "nightowl",
    title: "The Night Owls",
    subtitle: "Cocktails & Culture",
    color: "bg-[#C2714F]", // Terracotta
    hex: "#C2714F",
    icon: <Zap size={20} />,
    tags: ["Spontaneous", "Foodies", "Extroverted"],
    stats: { battery: "High Energy", cadence: "Weekends", depth: "Lively Debate" },
    desc: "You thrive after 8 PM. We curate circles of high-energy individuals who want to try the newest natural wine bar, catch an indie gig, and keep the conversation flowing.",
    avatars: [
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&q=80",
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&q=80"
    ]
  },
  {
    id: "creators",
    title: "The Creators",
    subtitle: "Art & Board Games",
    color: "bg-[#E8B042]", // Mustard
    hex: "#E8B042",
    icon: <Fingerprint size={20} />,
    tags: ["Creative", "Strategic", "Ambiverts"],
    stats: { battery: "Balanced", cadence: "Bi-Weekly", depth: "Collaborative" },
    desc: "From pottery classes to intense Catan sessions. This circle is for the makers, the thinkers, and the hobbyists who want to bond over shared activities.",
    avatars: [
     
      "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&q=80",
      "https://images.unsplash.com/photo-1530268729831-4b0b9e170218?w=150&q=80",
      "https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=150&q=80",
      "https://images.unsplash.com/photo-1542206395-9feb3edaa68d?w=150&q=80"
    ]
  }
];

export default function MachineSection() {
  const [activeProfile, setActiveProfile] = useState(VIBE_PROFILES[0]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [scannedData, setScannedData] = useState([]);

  // Trigger the complex scanning animation when a user clicks a new vibe
  const handleVibeSelect = (profile) => {
    if (activeProfile.id === profile.id || isProcessing) return;
    setIsProcessing(true);
    setActiveProfile(profile);
    setScannedData([]);

    // Simulate the algorithm extracting data tags
    setTimeout(() => setScannedData([profile.tags[0]]), 600);
    setTimeout(() => setScannedData([profile.tags[0], profile.tags[1]]), 1200);
    setTimeout(() => {
      setScannedData(profile.tags);
      setIsProcessing(false);
    }, 1800);
  };

  return (
    <section className="relative w-full min-h-screen py-24 px-4 flex flex-col items-center bg-[#F5F1E7] overflow-hidden z-10">
      
      {/* --- AMBIENT BACKGROUND GLOWS --- */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div 
          className="absolute top-0 right-0 w-[50vw] h-[50vw] rounded-full blur-[120px] opacity-40 transition-colors duration-1000"
          style={{ backgroundColor: activeProfile.hex }}
          animate={{ scale: [1, 1.1, 1], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* --- HEADER --- */}
      <div className="text-center mb-16 z-20 max-w-3xl">
        <span className="text-[#C2714F] font-bold tracking-widest uppercase text-sm mb-4 block flex items-center justify-center gap-2">
          <Activity size={16} /> The Matching Engine
        </span>
        <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
          We sort by <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C2714F] to-[#E8B042]">vibe.</span> <br className="hidden md:block"/> Not just age.
        </h2>
        <p className="text-xl text-gray-600 font-medium">
          Dating apps use basic filters. Our algorithm analyzes 40+ behavioral data points—from social battery capacity to conversational cadence—to build the perfect table of six.
        </p>
      </div>

      {/* --- THE MASSIVE INTERACTIVE DASHBOARD --- */}
      <div className="relative w-full max-w-6xl flex flex-col lg:flex-row gap-6 lg:gap-8 z-20">
        
        {/* LEFT COLUMN: Vibe Selectors (The Controls) */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4">
          <h3 className="text-sm font-bold text-gray-400 tracking-widest uppercase mb-2 pl-2">1. Select a Blueprint</h3>
          
          {VIBE_PROFILES.map((profile) => {
            const isActive = activeProfile.id === profile.id;
            return (
              <button
                key={profile.id}
                onClick={() => handleVibeSelect(profile)}
                disabled={isProcessing}
                className={`relative flex items-center gap-4 p-5 rounded-2xl transition-all duration-300 text-left overflow-hidden border-2
                  ${isActive 
                    ? 'bg-white border-transparent shadow-[0_20px_40px_rgba(0,0,0,0.08)]' 
                    : 'bg-white/40 border-white/50 hover:bg-white/60 text-gray-500'}`}
              >
                {/* Active Outline Glow */}
                {isActive && (
                  <motion.div 
                    layoutId="active-border"
                    className="absolute inset-0 border-[3px] rounded-2xl pointer-events-none"
                    style={{ borderColor: profile.hex }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  />
                )}
                
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-inner ${profile.color} ${isActive ? 'scale-110' : 'scale-100'} transition-transform`}>
                  {profile.icon}
                </div>
                <div>
                  <h4 className={`text-xl font-black ${isActive ? 'text-gray-900' : ''}`}>{profile.title}</h4>
                  <p className="text-sm font-medium opacity-80">{profile.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* RIGHT COLUMN: The Machine & Output Panel */}
        <div className="w-full lg:w-2/3 relative flex flex-col gap-6">
          
          <h3 className="text-sm font-bold text-gray-400 tracking-widest uppercase mb-[-10px] pl-2">2. Algorithm processing</h3>

          {/* THE SCANNER CHAMBER (Glassmorphic) */}
          <div className="w-full h-64 md:h-80 bg-white/30 backdrop-blur-xl border border-white/60 rounded-[2rem] shadow-[inset_0_4px_20px_rgba(255,255,255,0.8),0_20px_40px_rgba(0,0,0,0.05)] relative overflow-hidden flex items-center justify-center">
            
            {/* Background Grid inside scanner */}
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:20px_20px]" />

            {/* Scanning Laser Animation */}
            <AnimatePresence>
              {isProcessing && (
                <motion.div 
                  className="absolute left-0 w-1 h-full bg-white shadow-[0_0_20px_4px_rgba(255,255,255,0.8)] z-30"
                  style={{ boxShadow: `0 0 20px 4px ${activeProfile.hex}` }}
                  initial={{ x: "0%" }}
                  animate={{ x: "1000%" }}
                  transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                />
              )}
            </AnimatePresence>

            {/* The Avatars being scanned */}
            <div className="relative z-20 flex gap-2 md:gap-6 items-center">
              <AnimatePresence mode="popLayout">
                {activeProfile.avatars.map((img, i) => (
                  <motion.div
                    key={`${activeProfile.id}-avatar-${i}`}
                    initial={{ opacity: 0, scale: 0, y: -50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 50 }}
                    transition={{ 
                      type: "spring", 
                      stiffness: 100, 
                      damping: 12, 
                      delay: isProcessing ? i * 0.15 : 0 
                    }}
                    className="relative group"
                  >
                    <Orb 
                      imgSrc={img} 
                      size="w-14 h-14 md:w-20 md:h-20" 
                      className={`border-[3px] border-white shadow-lg ${isProcessing ? 'animate-pulse' : ''}`} 
                    />
                    
                    {/* Connecting line between avatars */}
                    {i !== activeProfile.avatars.length - 1 && (
                      <div className={`absolute top-1/2 left-[100%] w-2 md:w-6 h-[2px] -translate-y-1/2 transition-colors duration-500 ${isProcessing ? 'bg-gray-300' : 'bg-[#C2714F]'}`} />
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Data Tags Popping out during processing */}
            <div className="absolute top-6 w-full flex justify-center gap-4 z-30 pointer-events-none">
              <AnimatePresence>
                {scannedData.map((tag, i) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                    className="bg-gray-900/80 backdrop-blur-md text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg"
                  >
                    <Filter size={12} /> {tag}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Success Overlay */}
            <AnimatePresence>
              {!isProcessing && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute bottom-6 bg-white/90 backdrop-blur-md text-gray-900 text-sm font-black px-4 py-2 rounded-full flex items-center gap-2 shadow-lg"
                >
                  <CheckCircle2 size={16} color={activeProfile.hex} /> Perfect Circle Formed
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* THE OUTPUT DATA PANEL */}
          <motion.div 
            className="w-full bg-white rounded-[2rem] p-6 md:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.06)] border border-gray-100 flex flex-col md:flex-row gap-8 relative overflow-hidden"
            initial={false}
            animate={{ opacity: isProcessing ? 0.5 : 1 }}
          >
            {/* Color Strip on the left */}
            <motion.div 
              className="absolute left-0 top-0 bottom-0 w-2 transition-colors duration-500" 
              style={{ backgroundColor: activeProfile.hex }}
            />

            <div className="flex-1 pl-2">
              <h4 className="text-2xl font-black text-gray-900 mb-3">{activeProfile.title} Group</h4>
              <p className="text-gray-600 font-medium leading-relaxed mb-6">
                {activeProfile.desc}
              </p>
              <button 
                className="font-bold text-sm tracking-widest uppercase flex items-center gap-2 hover:opacity-70 transition-opacity"
                style={{ color: activeProfile.hex }}
              >
                Join this Waitlist <Zap size={16} />
              </button>
            </div>

            {/* Deep Stats Column */}
            <div className="flex-1 grid grid-cols-2 gap-4">
              <div className="bg-[#F5F1E7] rounded-xl p-4 flex flex-col justify-center">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Social Battery</span>
                <span className="text-gray-900 font-black text-lg">{activeProfile.stats.battery}</span>
              </div>
              <div className="bg-[#F5F1E7] rounded-xl p-4 flex flex-col justify-center">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Meetup Cadence</span>
                <span className="text-gray-900 font-black text-lg">{activeProfile.stats.cadence}</span>
              </div>
              <div className="col-span-2 bg-[#F5F1E7] rounded-xl p-4 flex flex-col justify-center">
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Connection Depth</span>
                <span className="text-gray-900 font-black text-lg">{activeProfile.stats.depth}</span>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}