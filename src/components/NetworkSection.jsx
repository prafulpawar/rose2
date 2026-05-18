import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Users, ArrowRight } from 'lucide-react';
import Orb from './Orb';

// --- TIMELINE COPY ---
const TIMELINE = [
  {
    step: 0,
    time: "Week 01",
    title: "Strangers at a Table",
    desc: "5 strangers meet for coffee. It's polite, a little nerve-wracking, but the algorithm did its job. You share a few laughs and exchange numbers.",
  },
  {
    step: 1,
    time: "Month 02",
    title: "The Core Formed",
    desc: "The 4-week program is over, but the circle remains. You now have a dedicated group chat to text when you're bored or want to grab a drink.",
  },
  {
    step: 2,
    time: "Month 08",
    title: "The Ripple Effect",
    desc: "Members start bringing their 'other' friends around. You host a BBQ. The circle of 5 naturally expands to include partners and coworkers.",
  },
  {
    step: 3,
    time: "Year 02+",
    title: "The Ecosystem",
    desc: "Cabin trips, weddings, standing Sunday dinners. What started as an awkward coffee meetup is now the massive sociological anchor of your adult life.",
  }
];

// --- NETWORK GENERATION LOGIC ---
// We generate the mathematical positions of the nodes ONCE so they don't jump around on re-renders.
const generateNetwork = () => {
  const core = [];
  const secondary = [];
  const tertiary = [];
  const labels = ["Roommate", "Partner", "Coworker", "College Friend", "Sibling"];

  // 1. Generate Core 5
  for (let i = 0; i < 5; i++) {
    const angle = (i / 5) * Math.PI * 2;
    core.push({ 
      id: `core-${i}`, x: Math.cos(angle) * 70, y: Math.sin(angle) * 70, 
      color: "bg-[#C2714F]", label: "Original Member" 
    });
  }

  // 2. Generate Secondary (Branching off core)
  core.forEach((parent, i) => {
    for (let j = 0; j < 2; j++) {
      const angle = Math.atan2(parent.y, parent.x) + (Math.random() - 0.5) * 1.5;
      const radius = 160 + Math.random() * 30;
      secondary.push({ 
        id: `sec-${i}-${j}`, parentId: parent.id, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, 
        color: "bg-[#8E9E82]", label: `${labels[Math.floor(Math.random() * labels.length)]}` 
      });
    }
  });

  // 3. Generate Tertiary (Branching off secondary)
  secondary.forEach((parent, i) => {
    for (let j = 0; j < 2; j++) {
      const angle = Math.atan2(parent.y, parent.x) + (Math.random() - 0.5) * 1;
      const radius = 260 + Math.random() * 40;
      tertiary.push({ 
        id: `tert-${i}-${j}`, parentId: parent.id, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, 
        color: "bg-[#E8B042]", label: "Extended Network" 
      });
    }
  });

  return { core, secondary, tertiary };
};

export default function NetworkSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [hoveredNode, setHoveredNode] = useState(null);
  
  // Memoize so it stays perfectly stable during state changes
  const network = useMemo(() => generateNetwork(), []);

  return (
    <section className="relative w-full py-32 px-6 bg-[#F5F1E7] overflow-hidden">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-16 z-20 px-4">
          <span className="text-[#8E9E82] font-bold tracking-widest uppercase text-sm mb-4 block flex items-center justify-center gap-2">
            <Network size={16} /> The Long Game
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
            It doesn't stop at <span className="text-[#8E9E82]">week four.</span>
          </h2>
          <p className="mt-6 text-xl text-gray-600 font-medium max-w-2xl mx-auto">
            Hover over the network map and drag the timeline to see what happens when you invest in a curated circle.
          </p>
        </div>

        {/* --- INTERACTIVE NETWORK VISUALIZER --- */}
        <div className="relative w-full h-[500px] bg-white/50 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border-4 border-white mb-16 flex items-center justify-center overflow-hidden">
          
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:20px_20px]" />

          {/* Living/Breathing Container */}
          <motion.div 
            className="relative w-full h-full flex items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          >
            {/* 1. SVG LINES LAYER */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible">
              
              {/* Core to Core Lines (Step 1+) */}
              <AnimatePresence>
                {activeStep >= 1 && network.core.map((node, i) => {
                  const nextNode = network.core[(i + 1) % network.core.length];
                  return (
                    <motion.line
                      key={`line-core-${i}`}
                      x1={`calc(50% + ${node.x}px)`} y1={`calc(50% + ${node.y}px)`}
                      x2={`calc(50% + ${nextNode.x}px)`} y2={`calc(50% + ${nextNode.y}px)`}
                      stroke="#C2714F" strokeWidth="3" strokeOpacity="0.4" strokeDasharray="6 6"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                    />
                  );
                })}
              </AnimatePresence>

              {/* Core to Secondary Lines (Step 2+) */}
              <AnimatePresence>
                {activeStep >= 2 && network.secondary.map((node, i) => {
                  const parent = network.core.find(c => c.id === node.parentId);
                  return (
                    <motion.line
                      key={`line-sec-${i}`}
                      x1={`calc(50% + ${parent.x}px)`} y1={`calc(50% + ${parent.y}px)`}
                      x2={`calc(50% + ${node.x}px)`} y2={`calc(50% + ${node.y}px)`}
                      stroke="#8E9E82" strokeWidth="2" strokeOpacity="0.3"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.05 }}
                    />
                  );
                })}
              </AnimatePresence>

              {/* Secondary to Tertiary Lines (Step 3+) */}
              <AnimatePresence>
                {activeStep >= 3 && network.tertiary.map((node, i) => {
                  const parent = network.secondary.find(s => s.id === node.parentId);
                  return (
                    <motion.line
                      key={`line-tert-${i}`}
                      x1={`calc(50% + ${parent.x}px)`} y1={`calc(50% + ${parent.y}px)`}
                      x2={`calc(50% + ${node.x}px)`} y2={`calc(50% + ${node.y}px)`}
                      stroke="#E8B042" strokeWidth="1" strokeOpacity="0.2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.02 }}
                    />
                  );
                })}
              </AnimatePresence>
            </svg>

            {/* 2. HTML NODES LAYER */}
            {/* Core Nodes */}
            {network.core.map((node) => (
              <Node key={node.id} data={node} isActive={true} hoveredNode={hoveredNode} setHovered={setHoveredNode} size="w-10 h-10" />
            ))}
            
            {/* Secondary Nodes */}
            <AnimatePresence>
              {activeStep >= 2 && network.secondary.map((node, i) => (
                <Node key={node.id} data={node} isActive={true} delay={i * 0.05} hoveredNode={hoveredNode} setHovered={setHoveredNode} size="w-6 h-6" />
              ))}
            </AnimatePresence>

            {/* Tertiary Nodes */}
            <AnimatePresence>
              {activeStep >= 3 && network.tertiary.map((node, i) => (
                <Node key={node.id} data={node} isActive={true} delay={i * 0.02} hoveredNode={hoveredNode} setHovered={setHoveredNode} size="w-4 h-4 opacity-70" />
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Floating Data Context Card */}
          <motion.div 
            key={activeStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute bottom-6 right-6 md:w-80 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.1)] border border-white z-30 pointer-events-none"
          >
            <div className="flex items-center gap-2 text-[#C2714F] font-black uppercase tracking-widest text-xs mb-3">
              <Users size={14} /> Stage {activeStep + 1}: {TIMELINE[activeStep].time}
            </div>
            <h4 className="text-xl font-black text-gray-900 mb-2">{TIMELINE[activeStep].title}</h4>
            <p className="text-sm text-gray-600 font-medium leading-relaxed">{TIMELINE[activeStep].desc}</p>
          </motion.div>
        </div>

        {/* --- INTERACTIVE TIMELINE SLIDER --- */}
        <div className="w-full max-w-3xl relative">
          {/* Custom Range Slider */}
          <input
            type="range"
            min="0"
            max="3"
            step="1"
            value={activeStep}
            onChange={(e) => setActiveStep(parseInt(e.target.value))}
            className="w-full h-3 bg-white border-2 border-gray-200 rounded-lg appearance-none cursor-pointer outline-none z-20 relative"
            style={{
              background: `linear-gradient(to right, #8E9E82 ${(activeStep / 3) * 100}%, white ${(activeStep / 3) * 100}%)`
            }}
          />
          
          <div className="flex justify-between mt-6 px-2">
            {TIMELINE.map((step, i) => (
              <div 
                key={i} 
                onClick={() => setActiveStep(i)}
                className={`text-center cursor-pointer transition-all duration-300 w-24 ${activeStep === i ? 'scale-110' : 'opacity-50 hover:opacity-100'}`}
              >
                <div className={`text-xs font-black uppercase tracking-widest mb-1 ${activeStep === i ? 'text-[#8E9E82]' : 'text-gray-400'}`}>
                  {step.time}
                </div>
                <div className={`text-sm font-bold ${activeStep === i ? 'text-gray-900' : 'text-gray-500'}`}>
                  {step.title}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// --- SUBCOMPONENT: INTERACTIVE NODE ---
function Node({ data, isActive, delay = 0, hoveredNode, setHovered, size }) {
  const isHovered = hoveredNode === data.id;

  return (
    <motion.div
      className="absolute z-20 cursor-pointer"
      style={{ top: `calc(50% + ${data.y}px)`, left: `calc(50% + ${data.x}px)` }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: "spring", delay }}
      onMouseEnter={() => setHovered(data.id)}
      onMouseLeave={() => setHovered(null)}
    >
      {/* Counter-rotate the node so it stays upright while the whole map spins */}
      <motion.div 
        animate={{ rotate: -360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="relative"
      >
        <Orb color={data.color} size={size} className={`border-2 border-white transition-all duration-300 ${isHovered ? 'scale-150 shadow-[0_0_20px_rgba(255,255,255,1)]' : 'shadow-md'}`} />
        
        {/* Hover Tooltip */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, y: 10, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-gray-900 text-white text-[10px] font-bold px-3 py-1.5 rounded-md whitespace-nowrap shadow-xl pointer-events-none z-50"
            >
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
              {data.label}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}