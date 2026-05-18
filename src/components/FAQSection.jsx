import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import Orb from './Orb'; // Re-using your physical orb component

const FAQS = [
  { 
    q: "What if I don't vibe with my circle?", 
    a: "That's why we have a 4-week structure. If it's a total mismatch after Week 1, you can discretely opt-out. We'll re-match you in the next cohort at no extra cost, no awkwardness required." 
  },
  { 
    q: "Is this a dating service?", 
    a: "Strictly no. RoseBuddies is for platonic friendship only. Anyone violating the platonic boundary is permanently banned. This is a safe space to find your people." 
  },
  { 
    q: "Do I have to pay for the activities?", 
    a: "Your flat fee covers the curation, the dedicated hosts, and your first round of coffee/drinks. Larger activities (like pottery or dinners) are pay-your-own-way, but we negotiate heavy group discounts for you." 
  },
  { 
    q: "What is the age range?", 
    a: "We currently serve adults aged 22-45. To ensure maximum relatability, we group cohorts strictly within a 5-7 year age range. You'll always be matched with peers in a similar life stage." 
  },
  { 
    q: "How many people are in a circle?", 
    a: "Exactly 5 to 6 people. Data shows this is the perfect number—small enough for deep, intimate conversations, but large enough that if one person is busy, the hangout still happens." 
  }
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0); // First one open by default

  return (
    <section className="relative w-full py-32 px-6 md:px-12 bg-[#F5F1E7] overflow-hidden">
      
      {/* Background Graphic */}
      <div className="absolute top-0 right-0 w-[50vw] h-[100%] bg-white/40 pointer-events-none rounded-l-[5rem]" />

      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 relative z-10">
        
        {/* =========================================
            LEFT SIDE: STICKY HEADER & PHYSICS
            ========================================= */}
        <div className="w-full lg:w-1/3 flex flex-col items-start lg:sticky lg:top-32 h-fit">
          
          <span className="text-[#8E9E82] font-bold tracking-widest uppercase text-sm mb-4 flex items-center gap-2">
            <HelpCircle size={16} /> FAQs
          </span>
          
          <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-[1.1] mb-6">
            The Ground <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8E9E82] to-[#6B7A8F]">Rules.</span>
          </h2>
          
          <p className="text-xl text-gray-600 font-medium mb-12">
            Everything you need to know about how we curate your new friend group.
          </p>

          {/* Interactive Bouncing Question Mark Orb */}
          <motion.div
            drag
            dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
            dragElastic={0.4}
            className="hidden lg:flex items-center justify-center cursor-grab active:cursor-grabbing"
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative">
              <Orb color="bg-[#8E9E82]" size="w-24 h-24" className="shadow-[0_20px_40px_rgba(142,158,130,0.3)] border-4 border-white" />
              <span className="absolute inset-0 flex items-center justify-center text-4xl font-black text-white pointer-events-none">?</span>
            </div>
          </motion.div>
          <p className="hidden lg:block text-xs font-bold text-gray-400 uppercase tracking-widest mt-4 ml-6 animate-pulse">Grab Me</p>

        </div>

        {/* =========================================
            RIGHT SIDE: INTERACTIVE ACCORDION
            ========================================= */}
        <div className="w-full lg:w-2/3 flex flex-col gap-4">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            
            return (
              <motion.div 
                key={i}
                layout // Enables smooth physical pushing when opening/closing
                className={`overflow-hidden transition-colors duration-500 rounded-3xl ${isOpen ? 'bg-white shadow-[0_20px_40px_rgba(0,0,0,0.06)] border-[3px] border-white' : 'bg-white/40 border-[3px] border-transparent hover:bg-white/70'}`}
              >
                <button 
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none group"
                >
                  <span className={`text-xl md:text-2xl font-black transition-colors ${isOpen ? 'text-gray-900' : 'text-gray-600 group-hover:text-gray-900'}`}>
                    {faq.q}
                  </span>
                  
                  {/* The Icon Button */}
                  <motion.div 
                    layout
                    className={`shrink-0 ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-sm
                      ${isOpen ? 'bg-[#8E9E82] text-white' : 'bg-white text-gray-400 group-hover:bg-gray-100'}`}
                  >
                    {isOpen ? <Minus size={20} strokeWidth={3} /> : <Plus size={20} strokeWidth={3} />}
                  </motion.div>
                </button>
                
                {/* The Answer Dropdown */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ type: "spring", stiffness: 100, damping: 20 }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-lg text-gray-600 font-medium leading-relaxed">
                        <motion.div 
                          initial={{ y: -10, opacity: 0 }} 
                          animate={{ y: 0, opacity: 1 }} 
                          transition={{ delay: 0.1 }}
                        >
                          {faq.a}
                        </motion.div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}