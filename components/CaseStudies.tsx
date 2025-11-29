import React from 'react';
import { motion } from 'framer-motion';

const cases = [
  { id: 1, name: 'Northern Power', stat: '-32%', desc: 'Loss Reduction' },
  { id: 2, name: 'Metro Electric', stat: '99.9%', desc: 'Uptime Achieved' },
  { id: 3, name: 'EcoGrid', stat: '$14M', desc: 'Revenue Recovered' },
  { id: 4, name: 'HighVolt Systems', stat: '2.5x', desc: 'Faster Response' },
];

const CaseStudies: React.FC = () => {
  return (
    <section className="w-full py-24 bg-neutral-950 border-t border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-2xl font-bold mb-2">Validated Performance</h2>
        <p className="text-gray-500 font-mono text-sm">Trusted by national infrastructure providers.</p>
      </div>

      {/* Horizontal Scroll Container */}
      <div className="flex overflow-x-auto pb-12 px-6 gap-6 no-scrollbar snap-x snap-mandatory">
         {cases.map((item) => (
            <motion.div 
               key={item.id}
               className="snap-center shrink-0 w-[300px] h-[350px] relative bg-neutral-900 border border-neutral-800 rounded-lg group overflow-hidden cursor-pointer"
               whileHover={{ y: -5 }}
               transition={{ duration: 0.2 }}
               data-hoverable="true"
            >
               {/* Beam of light effect */}
               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-full bg-gradient-to-t from-indigo-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"></div>

               <div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
                  <h3 className="text-xl font-bold text-gray-300 mb-8 group-hover:text-white transition-colors">{item.name}</h3>
                  
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 group-hover:from-neon group-hover:to-indigo-500 transition-all duration-300">
                        {item.stat}
                      </div>
                      <p className="mt-2 text-sm font-mono text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        {item.desc}
                      </p>
                  </div>
               </div>

               {/* Decorative corners */}
               <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-neutral-700"></div>
               <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-neutral-700"></div>
               <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-neutral-700"></div>
               <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-neutral-700"></div>
            </motion.div>
         ))}
      </div>
    </section>
  );
};

export default CaseStudies;