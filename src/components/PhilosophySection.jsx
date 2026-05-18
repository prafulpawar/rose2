import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Clock, Map, Heart } from 'lucide-react';

const PILLARS = [
  {
    id: "proximity",
    icon: <Map size={24} />,
    title: "Proximity",
    desc: "In college, your friends lived down the hall. As adults, geography is a barrier. We map cohorts tightly by neighborhood so hanging out is friction-free.",
    color: "#8E9E82", // Sage
    pos: { top: "10%", left: "50%", x: "-50%", y: "0" }
  },
  {
    id: "repetition",
    icon: <Clock size={24} />,
    title: "Continuous Interaction",
    desc: "Sociologists call it 'Unplanned Repeated Interactions'. Meeting once isn't enough. Our 4-week structure forces repetition until comfort naturally kicks in.",
    color: "#E8B042", // Mustard
    pos: { top: "70%", left: "15%", x: "0", y: "0" }
  },
  {
    id: "vulnerability",
    icon: <Heart size={24} />,
    title: "Shared Vulnerability",
    desc: "Small talk is the enemy of deep connection. By doing novel activities together (like bad pottery), defenses drop and genuine bonding accelerates.",
    color: "#C2714F", // Terracotta
    pos: { top: "70%", left: "85%", x: "-100%", y: "0" }
  }
];

export default function PhilosophySection() {
  const [hoveredPillar, setHoveredPillar] = useState(null);

  return (
    <section className="relative w-full py-32 px-6 md:px-12 bg-[#2A2A2A] text-white overflow-hidden">
      
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,rgba(194,113,79,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        {/* LEFT: Copy */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <span className="text-[#E8B042] font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
            <BrainCircuit size={16} /> The Science of Friendship
          </span>
          <h2 className="text-4xl md:text-6xl font-black leading-tight mb-8">
            Why is it so hard to make friends as an adult?
          </h2>
          <p className="text-xl text-gray-400 font-medium leading-relaxed mb-8">
            It’s not your fault. You aren't losing your social skills. You've simply lost the <span className="text-white">sociological infrastructure</span> that naturally creates friendships in childhood and college.
          </p>
          <p className="text-lg text-gray-500 font-medium leading-relaxed">
            RoseBuddies doesn't just introduce you to people. We artificially recreate the exact three environmental conditions required for deep human bonding to occur.
          </p>
        </div>

        {/* RIGHT: Interactive Venn Diagram / Nodes */}
        <div className="w-full lg:w-1/2 h-[500px] relative flex items-center justify-center">
          
          {/* Central Core */}
          <motion.div 
            className="absolute z-20 w-32 h-32 rounded-full backdrop-blur-xl border border-white/20 bg-white/5 flex items-center justify-center shadow-[0_0_50px_rgba(255,255,255,0.1)] text-center p-4"
            animate={{ 
              boxShadow: hoveredPillar 
                ? `0 0 80px ${PILLARS.find(p => p.id === hoveredPillar).color}40` 
                : '0 0 50px rgba(255,255,255,0.1)' 
            }}
          >
            <span className="font-black text-sm uppercase tracking-widest">The<br/>Circle</span>
          </motion.div>

          {/* Glowing connecting lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
            {PILLARS.map((pillar) => {
              const isActive = hoveredPillar === pillar.id;
              return (
                <motion.line 
                  key={`line-${pillar.id}`}
                  x1="50%" y1="50%" 
                  x2={pillar.id === "proximity" ? "50%" : pillar.id === "repetition" ? "25%" : "75%"} 
                  y2={pillar.id === "proximity" ? "25%" : "60%"} 
                  stroke={isActive ? pillar.color : "rgba(255,255,255,0.1)"} 
                  strokeWidth={isActive ? "4" : "2"}
                  strokeDasharray={isActive ? "none" : "5 5"}
                  className="transition-all duration-500"
                />
              )
            })}
          </svg>

          {/* The Pillars (Interactive Nodes) */}
          {PILLARS.map((pillar) => {
            const isActive = hoveredPillar === pillar.id;
            const isFaded = hoveredPillar && !isActive;

            return (
              <motion.div
                key={pillar.id}
                className={`absolute z-30 cursor-pointer transition-opacity duration-300 ${isFaded ? 'opacity-30' : 'opacity-100'}`}
                style={{ top: pillar.pos.top, left: pillar.pos.left, transform: `translate(${pillar.pos.x}, ${pillar.pos.y})` }}
                onMouseEnter={() => setHoveredPillar(pillar.id)}
                onMouseLeave={() => setHoveredPillar(null)}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex flex-col items-center group relative">
                  {/* Node Icon */}
                  <div 
                    className="w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-colors duration-500 shadow-2xl relative z-20"
                    style={{ backgroundColor: isActive ? pillar.color : '#3A3A3A', color: isActive ? '#fff' : '#888' }}
                  >
                    {pillar.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className={`font-black tracking-widest uppercase text-sm mb-2 transition-colors ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {pillar.title}
                  </h3>

                  {/* Expanding Description (Only visible on hover) */}
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: isActive ? 'auto' : 0, opacity: isActive ? 1 : 0 }}
                    className="w-64 text-center overflow-hidden absolute top-full mt-2 bg-gray-800/90 backdrop-blur-md p-4 rounded-xl border border-white/10 shadow-2xl z-30 pointer-events-none"
                  >
                    <p className="text-xs text-gray-300 font-medium leading-relaxed">{pillar.desc}</p>
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  );
}