import React from 'react';
import { motion } from 'framer-motion';
import { Lock } from 'lucide-react';

const Security: React.FC = () => {
  return (
    <section className="w-full py-32 bg-black relative overflow-hidden flex flex-col items-center justify-center">
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black"></div>

      <div className="relative z-10 text-center px-4">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="mb-8"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">Military Grade Protocol</h2>
          <p className="text-gray-400 max-w-md mx-auto font-mono text-sm">
            End-to-end encryption. ISO 27001 Certified. 
            <br/>Your grid data never leaves the secure enclave.
          </p>
        </motion.div>

        {/* The Pulsing Core */}
        <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
           {/* Outer Ring */}
           <motion.div 
             className="absolute inset-0 border border-indigo-900/50 rounded-full"
             animate={{ rotate: 360 }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           >
              <div className="absolute top-0 left-1/2 w-2 h-2 bg-indigo-500 rounded-full -translate-x-1/2 -translate-y-1/2 box-shadow-glow"></div>
           </motion.div>

           {/* Middle Ring */}
           <motion.div 
             className="absolute inset-8 border border-indigo-700/50 rounded-full border-dashed"
             animate={{ rotate: -360 }}
             transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
           />

           {/* Inner Pulsing Ring */}
           <motion.div 
             className="absolute inset-16 border-2 border-neon rounded-full opacity-50"
             animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.6, 0.2] }}
             transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
           />

           {/* Core Icon */}
           <div className="relative z-20 bg-black p-4 rounded-full border border-neutral-800">
              <Lock className="text-white w-8 h-8" />
           </div>
           
           {/* Ripple Effect */}
           <motion.div
              className="absolute z-0 w-full h-full rounded-full border border-neon"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
           />
        </div>
        
        <div className="mt-12 flex justify-center gap-8 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                AES-256
            </div>
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                SOC-2 Compliant
            </div>
            <div className="flex items-center gap-2">
                <div className="w-1 h-1 bg-green-500 rounded-full"></div>
                Air-Gapped Backup
            </div>
        </div>
      </div>
    </section>
  );
};

export default Security;