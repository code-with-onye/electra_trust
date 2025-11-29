import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';

// Noisy data for "Messy" state
const messyData = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  load: 50 + Math.random() * 40 - 20, // High variance
  loss: 20 + Math.random() * 15,
}));

// Clean data for "Optimized" state
const cleanData = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  load: 60 + Math.sin(i * 0.5) * 5, // Smooth sine wave
  loss: 2 + Math.random() * 1, // Low variance
}));

const Challenge: React.FC = () => {
  const [isClean, setIsClean] = useState(false);

  return (
    <section className="relative w-full py-24 px-6 md:px-20 bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Side */}
        <div className="order-2 lg:order-1">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The <span className={isClean ? "text-neon" : "text-orange-500"}>
              {isClean ? "Solution" : "Leakage"}
            </span> Protocol
          </h2>
          <p className="font-mono text-gray-400 mb-8 leading-relaxed">
            {isClean 
              ? "Electra harmonizes grid data. By synchronizing SCADA inputs with smart meter outputs, we eliminate ambiguity. Technical losses drop, reliability skyrockets, and revenue streams become crystal clear."
              : "Traditional grids suffer from 'Dark Data'. Non-technical losses, unsynchronized phases, and blind spots create a chaotic operational environment where revenue leaks away unnoticed."
            }
          </p>

          <div className="flex items-center gap-4">
            <span className={`text-sm font-mono ${!isClean ? 'text-orange-500 font-bold' : 'text-gray-600'}`}>CHAOS</span>
            
            {/* Circuit Breaker Toggle */}
            <button 
              data-hoverable="true"
              onClick={() => setIsClean(!isClean)}
              className="relative w-20 h-10 bg-neutral-800 rounded-sm border border-neutral-600 p-1 transition-colors duration-300"
              style={{
                borderColor: isClean ? 'var(--color-neon)' : '#F97316'
              }}
            >
               <motion.div 
                 className={`w-8 h-full shadow-md rounded-sm ${isClean ? 'bg-neon' : 'bg-orange-500'}`}
                 animate={{ x: isClean ? 38 : 0 }}
                 transition={{ type: "spring", stiffness: 500, damping: 30 }}
               />
            </button>
            
            <span className={`text-sm font-mono ${isClean ? 'text-neon font-bold' : 'text-gray-600'}`}>ORDER</span>
          </div>
        </div>

        {/* Chart Side */}
        <div className="order-1 lg:order-2 relative h-[400px] w-full bg-black/40 border border-neutral-800 rounded-lg p-6 overflow-hidden">
          <div className="absolute top-4 right-4 flex gap-2">
             <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isClean ? 'bg-indigo-500' : 'bg-orange-500'}`}></div>
                <span className="text-xs text-gray-400 font-mono">LOAD</span>
             </div>
             <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isClean ? 'bg-neon' : 'bg-red-500'}`}></div>
                <span className="text-xs text-gray-400 font-mono">LOSS</span>
             </div>
          </div>
          
          <AnimatePresence mode="wait">
             <motion.div 
               key={isClean ? 'clean' : 'messy'}
               initial={{ opacity: 0, filter: 'blur(10px)' }}
               animate={{ opacity: 1, filter: 'blur(0px)' }}
               exit={{ opacity: 0, filter: 'blur(10px)' }}
               transition={{ duration: 0.4 }}
               className="w-full h-full"
             >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={isClean ? cleanData : messyData}>
                    <XAxis dataKey="time" hide />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                      itemStyle={{ fontFamily: 'Fira Code', fontSize: '12px' }}
                    />
                    <Line 
                      type={isClean ? "monotone" : "linear"} 
                      dataKey="load" 
                      stroke={isClean ? "#4F46E5" : "#F97316"} 
                      strokeWidth={3} 
                      dot={false}
                      animationDuration={1500}
                    />
                    <Line 
                      type={isClean ? "step" : "linear"} 
                      dataKey="loss" 
                      stroke={isClean ? "#00FFFF" : "#EF4444"} 
                      strokeWidth={2} 
                      strokeDasharray={isClean ? "0" : "5 5"}
                      dot={false}
                      animationDuration={1500}
                    />
                  </LineChart>
                </ResponsiveContainer>
             </motion.div>
          </AnimatePresence>
          
          {/* Overlay Grid lines for aesthetics */}
          <div className="absolute inset-0 pointer-events-none" 
               style={{ 
                 backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)', 
                 backgroundSize: '40px 40px' 
               }}>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Challenge;