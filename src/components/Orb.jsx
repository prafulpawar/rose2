import React from 'react';
import { motion } from 'framer-motion';

export default function Orb({ 
  color, 
  imgSrc, 
  size = "w-10 h-10", 
  className = "", 
  layoutId, 
  style, 
  animate, 
  transition 
}) {
  return (
    <motion.div
      layoutId={layoutId}
      layout
      className={`relative rounded-full overflow-hidden flex items-center justify-center border-[2px] border-white/60 shadow-[inset_-4px_-4px_12px_rgba(0,0,0,0.1),inset_4px_4px_12px_rgba(255,255,255,0.9),0_15px_30px_rgba(0,0,0,0.15)] ${imgSrc ? 'bg-white' : color} ${size} ${className}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={animate || { scale: 1, opacity: 1 }}
      transition={transition || { type: "spring", stiffness: 200, damping: 20 }}
      style={style}
    >
      {/* The Image */}
      {imgSrc && (
        <img 
          src={imgSrc} 
          alt="Member Avatar" 
          className="w-full h-full object-cover pointer-events-none"
          draggable="false"
        />
      )}

      {/* NEW: The "Liquid Glass" Reflection Layer */}
      <div className="absolute inset-0 rounded-full pointer-events-none bg-gradient-to-br from-white/60 via-white/10 to-transparent opacity-60 mix-blend-overlay" />
      
      {/* NEW: The Top Edge Highlight (Makes it look like a physical marble/button) */}
      <div className="absolute top-[2%] left-[10%] right-[10%] h-[30%] bg-gradient-to-b from-white/80 to-transparent rounded-t-full opacity-50 pointer-events-none blur-[1px]" />
    </motion.div>
  );
}