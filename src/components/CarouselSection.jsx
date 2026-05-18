import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Sparkles, MoveRight } from 'lucide-react';

// --- IN-DEPTH CURATED CONTENT ---
const EXPERIENCES = [
  {
    week: "Week 01",
    title: "The Icebreaker",
    subtitle: "Guided Specialty Coffee",
    desc: "Low stakes, high quality. Meet your circle at a highly-rated local roaster. We provide a curated deck of conversation prompts to skip the small talk.",
    img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80",
    color: "#E8B042", // Mustard
    metadata: { time: "90 Mins", vibe: "Relaxed & Warm" }
  },
  {
    week: "Week 02",
    title: "The Shared Focus",
    subtitle: "Hands-on Pottery Class",
    desc: "Doing an activity side-by-side naturally lowers social anxiety. Get your hands dirty, laugh at your mistakes, and build organic camaraderie.",
    img: "https://images.unsplash.com/photo-1778074896094-5ab5b5a0ef06?q=80&w=703&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    color: "#6B7A8F", // Slate
    metadata: { time: "2 Hours", vibe: "Creative & Playful" }
  },
  {
    week: "Week 03",
    title: "The Deep Dive",
    subtitle: "Natural Wine & Tapas",
    desc: "Now that you know each other, it's time to open up. A dimly lit, intimate setting perfect for sharing plates, splitting a bottle, and deeper conversations.",
    img: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?w=600&q=80",
    color: "#C2714F", // Terracotta
    metadata: { time: "2.5 Hours", vibe: "Intimate & Candid" }
  },
  {
    week: "Week 04",
    title: "The Anchor",
    subtitle: "Sunday Trail Hike",
    desc: "Stepping outside the city. A beautiful morning hike followed by a local bakery run. This is where a matched group transitions into a real, lasting friend group.",
    img: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=600&q=80",
    color: "#8E9E82", // Sage
    metadata: { time: "3 Hours", vibe: "Active & Grounding" }
  },
  {
    week: "Ongoing",
    title: "The Alumni Network",
    subtitle: "Exclusive Member Events",
    desc: "Once your 4-week journey ends, you unlock access to our wider community. Massive private parties, trivia leagues, and spontaneous weekend pop-ups.",
    img: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=600&q=80",
    color: "#3A3A3A", // Dark Slate
    metadata: { time: "Lifetime", vibe: "Lively & Expansive" }
  }
];

export default function CarouselSection() {
  return (
    <section className="relative w-full py-32 flex flex-col items-center bg-[#F5F1E7] overflow-hidden z-10">
      
      {/* --- AMBIENT NOISE TEXTURE --- */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* --- HEADER --- */}
      <div className="relative z-20 w-full max-w-7xl px-6 md:px-12 flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div className="max-w-2xl">
          <span className="text-[#C2714F] font-bold tracking-widest uppercase text-sm mb-4 block flex items-center gap-2">
            <Sparkles size={16} /> The Itinerary
          </span>
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">
            Not just a meetup.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8E9E82] to-[#6B7A8F]">
              A 4-week journey.
            </span>
          </h2>
        </div>

        {/* Scroll Indicator Hint */}
        <div className="mt-8 md:mt-0 flex items-center gap-3 text-gray-500 font-bold uppercase tracking-widest text-xs animate-pulse">
          Swipe to Explore <MoveRight size={16} />
        </div>
      </div>

      {/* --- NATIVE SCROLL CAROUSEL --- */}
      {/* 
        Tailwind classes to hide scrollbar: 
        [&::-webkit-scrollbar]:hidden (Chrome/Safari/Edge)
        [-ms-overflow-style:none] (IE/Edge)
        [scrollbar-width:none] (Firefox)
      */}
      <div className="w-full flex gap-8 md:gap-12 px-6 md:px-12 py-10 overflow-x-auto snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] z-20">
        
        {EXPERIENCES.map((exp, i) => (
          <motion.div 
            key={i}
            // shrink-0 prevents the cards from squishing. snap-center makes them lock into the middle of the screen
            className="shrink-0 snap-center group relative w-[320px] md:w-[400px] h-[550px] rounded-[2.5rem] flex flex-col bg-white overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.06)] border-[4px] border-white/60 hover:shadow-[0_30px_60px_rgba(0,0,0,0.12)] transition-all duration-500"
            whileHover={{ y: -10 }}
            whileTap={{ scale: 0.98 }}
          >
            {/* IMAGE TOP HALF */}
            <div className="relative h-[45%] w-full overflow-hidden bg-gray-100">
              <motion.img 
                src={exp.img} 
                alt={exp.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 pointer-events-none"
                draggable="false"
              />
              
              {/* Floating Week Badge */}
              <div 
                className="absolute top-6 left-6 px-4 py-2 bg-white/90 backdrop-blur-md rounded-full text-xs font-black tracking-widest uppercase shadow-lg"
                style={{ color: exp.color }}
              >
                {exp.week}
              </div>
              
              {/* Gradient overlay to blend image into card */}
              <div className="absolute bottom-0 w-full h-24 bg-gradient-to-t from-white to-transparent" />
            </div>

            {/* CONTENT BOTTOM HALF */}
            <div className="flex-1 flex flex-col p-8 relative bg-white">
              
              {/* Colored accent line */}
              <div 
                className="absolute top-0 left-8 w-12 h-1 rounded-full" 
                style={{ backgroundColor: exp.color }} 
              />

              <h3 className="text-3xl font-black text-gray-900 mt-2 mb-1">{exp.title}</h3>
              <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">{exp.subtitle}</p>
              
              <p className="text-gray-600 font-medium leading-relaxed mb-6 flex-1">
                {exp.desc}
              </p>

              {/* Metadata Footer */}
              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <Clock size={16} style={{ color: exp.color }} />
                  {exp.metadata.time}
                </div>
                <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                  <MapPin size={16} style={{ color: exp.color }} />
                  {exp.metadata.vibe}
                </div>
              </div>

            </div>
          </motion.div>
        ))}

        {/* Dummy div to ensure the last card has padding on the right side when fully scrolled */}
        <div className="shrink-0 w-2 md:w-6" />
      </div>

    </section>
  );
}