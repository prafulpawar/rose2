import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, CheckCircle2, RotateCcw, Calendar, MapPin, MessageCircle } from 'lucide-react';

// --- IN-DEPTH DOUBLE-SIDED DATA ---
const REVIEWS = [
  {
    id: 1,
    quote: "I moved here for work and knew nobody. 4 weeks later, I have a group chat that actually makes plans.",
    author: "Sarah J.",
    circle: "The 'Sunday Slow' Circle",
    img: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80",
    color: "#C2714F", 
    vibe: "Matcha & Markets",
    defaultRotation: -8,
    offsetY: 20, offsetX: -10,
    backstory: {
      matched: "All 5 members reported 'Low Social Battery' but high desire for deep talks.",
      firstMeet: "A quiet corner at Equator Coffee.",
      latest: "Hosting a homemade pasta night."
    }
  },
  {
    id: 2,
    quote: "Way better than trying to make friends at a loud networking event. The curation is actually magic.",
    author: "David M.",
    circle: "The 'Night Owls' Circle",
    img: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&q=80",
    color: "#E8B042",
    vibe: "Natural Wine & Trivia",
    defaultRotation: 4,
    offsetY: -30, offsetX: -30,
    backstory: {
      matched: "Shared a love for obscure indie bands and competitive trivia.",
      firstMeet: "Bar Lupulus for natural wine tasting.",
      latest: "Won 1st place at Thursday Pub Trivia."
    }
  },
  {
    id: 3,
    quote: "We bonded over awful pottery. We just booked a cabin trip together for next month.",
    author: "Elena R.",
    circle: "The 'Creators' Circle",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    color: "#8E9E82", 
    vibe: "Art & Board Games",
    defaultRotation: -3,
    offsetY: 10, offsetX: 20,
    backstory: {
      matched: "Introverted creatives looking for parallel play.",
      firstMeet: "A disastrous but hilarious intro to wheel-throwing.",
      latest: "Booking an Airbnb in the woods for the weekend."
    }
  }
];

export default function TestimonialSection() {
  const containerRef = useRef(null);
  const [activeCard, setActiveCard] = useState(null);
  const [resetKey, setResetKey] = useState(0); // Used to force-reset the deck

  return (
    <section 
      ref={containerRef} 
      className="relative w-full py-40 flex flex-col items-center bg-[#F5F1E7] overflow-hidden perspective-[2000px]"
    >
      
      {/* Background Aesthetics */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-white rounded-full blur-[100px] pointer-events-none opacity-50" />

      {/* --- HEADER --- */}
      <div className="text-center mb-24 z-20 px-4 relative">
        <span className="text-[#C2714F] font-bold tracking-widest uppercase text-sm mb-4 block flex items-center justify-center gap-2">
          <Heart size={16} /> The Proof
        </span>
        <h2 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] tracking-tight">
          Don't just take our <br className="hidden md:block"/>
          <span className="relative inline-block">
            <span className="relative z-10 italic font-serif text-transparent bg-clip-text bg-gradient-to-r from-[#C2714F] to-[#E8B042]">word</span>
            <svg className="absolute -bottom-2 left-0 w-full h-4 text-[#E8B042] opacity-50" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path d="M0 10 Q 50 20 100 10" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </span>
          {' '}for it.
        </h2>
        <div className="flex items-center justify-center gap-6 mt-8">
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
            <Sparkles size={14} className="text-[#E8B042]" /> Drag to move
          </p>
          <div className="w-1.5 h-1.5 rounded-full bg-gray-300" />
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
            <RotateCcw size={14} className="text-[#8E9E82]" /> Click to flip
          </p>
        </div>
      </div>

      {/* --- THE SCATTERED 3D DECK --- */}
      <div className="relative w-full max-w-7xl flex flex-wrap justify-center px-4 md:px-12 z-20 pb-32">
        <AnimatePresence mode="popLayout">
          {REVIEWS.map((review, i) => (
            <PolaroidCard 
              key={`${review.id}-${resetKey}`} 
              review={review} 
              index={i} 
              containerRef={containerRef}
              isActive={activeCard === review.id}
              setActiveCard={setActiveCard}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Reset Deck Button */}
      <motion.button
        onClick={() => setResetKey(prev => prev + 1)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute bottom-12 z-30 px-6 py-3 bg-gray-900 text-white rounded-full font-bold text-sm shadow-[0_10px_20px_rgba(0,0,0,0.1)] flex items-center gap-2 hover:bg-[#C2714F] transition-colors"
      >
        <RotateCcw size={16} /> Recall Deck
      </motion.button>

    </section>
  );
}

// --- SUBCOMPONENT: INDIVIDUAL 3D POLAROID ---
function PolaroidCard({ review, index, containerRef, isActive, setActiveCard }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef(null);

  // 3D Tilt Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    if (!cardRef.current || isFlipped) return; // Don't tilt if flipped
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setActiveCard(null);
  };

  return (
    <motion.div
      ref={cardRef}
      // Drag Logic (Disabled when flipped so you can read it easily)
      drag={!isFlipped}
      dragConstraints={containerRef}
      dragElastic={0.6}
      dragTransition={{ bounceStiffness: 200, bounceDamping: 15 }}
      
      // Gravity Entry
      initial={{ opacity: 0, y: -300, rotate: (Math.random() - 0.5) * 60, scale: 0.8 }}
      whileInView={{ 
        opacity: 1, 
        y: review.offsetY, 
        x: review.offsetX,
        rotate: review.defaultRotation, 
        scale: 1 
      }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ type: "spring", stiffness: 80, damping: 12, delay: index * 0.15 }}
      
      // Stacking logic
      onMouseEnter={() => setActiveCard(review.id)}
      onMouseLeave={handleMouseLeave}
      onClick={() => setIsFlipped(!isFlipped)}
      
      style={{ 
        zIndex: isActive || isFlipped ? 50 : 10 + index,
        marginLeft: index !== 0 ? "-8%" : "0" // Overlap
      }}
      className="relative w-[320px] md:w-[380px] h-[480px] cursor-grab active:cursor-grabbing perspective-[1000px]"
    >
      {/* 3D Wrapper */}
      <motion.div
        style={{ 
          rotateX, 
          rotateY, 
          transformStyle: "preserve-3d" 
        }}
        animate={{ 
          rotateY: isFlipped ? 180 : 0, // The actual flip animation
          scale: isActive && !isFlipped ? 1.05 : isFlipped ? 1.15 : 1, // Scales up big when flipped
          rotateZ: isActive || isFlipped ? 0 : review.defaultRotation // Straightens out when active
        }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-full h-full relative"
      >
        
        {/* =======================
            FRONT OF POLAROID
            ======================= */}
        <div 
          className="absolute inset-0 bg-white p-5 pb-10 rounded-[1.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1),inset_0_0_0_1px_rgba(0,0,0,0.05)] backface-hidden"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          {/* Vibe Badge */}
          <motion.div 
            className="absolute -top-4 -right-4 bg-gray-900 text-white text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full flex items-center gap-1 shadow-xl z-20 border-2 border-white"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.8 }}
          >
            <CheckCircle2 size={12} style={{ color: review.color }} /> Vibe Match: 100%
          </motion.div>

          <div className="w-full h-[55%] rounded-xl overflow-hidden mb-6 bg-gray-100 relative pointer-events-none">
            <img 
              src={review.img} 
              alt="Happy Circle" 
              className="w-full h-full object-cover filter transition-all duration-500"
              style={{ filter: isActive ? "saturate(1.2) contrast(1.1)" : "saturate(0.9)" }}
            />
            {/* Holographic Glare Effect */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-tr from-transparent via-white to-transparent opacity-0 mix-blend-overlay"
              style={{ opacity: useTransform(x, [-0.5, 0.5], [0, 0.5]) }}
            />
          </div>

          <div className="px-2 pointer-events-none">
            <p className="text-xl font-black text-gray-800 leading-snug mb-4 tracking-tight">"{review.quote}"</p>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
              <div>
                <p className="text-sm font-bold text-gray-900">{review.author}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest" style={{ color: review.color }}>{review.circle}</p>
              </div>
            </div>
          </div>
        </div>

        {/* =======================
            BACK OF POLAROID (The Deep Dive)
            ======================= */}
        <div 
          className="absolute inset-0 p-8 rounded-[1.5rem] shadow-[0_30px_60px_rgba(0,0,0,0.15)] backface-hidden flex flex-col justify-between border-[4px] border-white"
          style={{ 
            backfaceVisibility: 'hidden', 
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            backgroundColor: review.color, // Uses the Vibe color for the back
          }}
        >
          {/* Tape Aesthetic */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/30 backdrop-blur-sm -rotate-2" />

          <div className="text-white relative z-10 pointer-events-none">
            <h3 className="text-3xl font-black mb-6 tracking-tight">{review.circle}</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-1">
                  <Heart size={14} /> The Match Logic
                </div>
                <p className="font-medium text-sm leading-relaxed">{review.backstory.matched}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-1">
                  <MapPin size={14} /> First Meetup
                </div>
                <p className="font-medium text-sm leading-relaxed">{review.backstory.firstMeet}</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-white/70 text-xs font-bold uppercase tracking-widest mb-1">
                  <MessageCircle size={14} /> Latest Update
                </div>
                <p className="font-medium text-sm leading-relaxed">{review.backstory.latest}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center text-white/50 text-[10px] font-bold uppercase tracking-widest pointer-events-none">
            <span>Verified Circle</span>
            <span>Click to close</span>
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}