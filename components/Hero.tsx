import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [bootText, setBootText] = useState<string[]>([]);
  const fullText = [
    "INITIALIZING CORE SYSTEMS...",
    "ESTABLISHING SECURE CONNECTION...",
    "GRID TOPOLOGY MAPPED.",
    "ELECTRA_OS V4.2.0 ONLINE."
  ];

  useEffect(() => {
    // Boot sequence effect
    let lineIndex = 0;
    const interval = setInterval(() => {
      if (lineIndex < fullText.length) {
        setBootText(prev => [...prev, fullText[lineIndex]]);
        lineIndex++;
      } else {
        clearInterval(interval);
      }
    }, 400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number; y: number; vx: number; vy: number }[] = [];
    const particleCount = 80;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
      });
    }

    let mouse = { x: -1000, y: -1000 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.fillStyle = '#0A0A0A';
      ctx.fillRect(0, 0, width, height);

      // Draw Grid Lines (subtle background)
      ctx.strokeStyle = '#121212';
      ctx.lineWidth = 1;
      const gridSize = 100;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
      }

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Interaction with mouse
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
           // Pull towards mouse slightly
           p.x += dx * 0.01;
           p.y += dy * 0.01;
           ctx.strokeStyle = `rgba(0, 255, 255, ${1 - dist / 200})`;
           ctx.lineWidth = 1;
           ctx.beginPath();
           ctx.moveTo(p.x, p.y);
           ctx.lineTo(mouse.x, mouse.y);
           ctx.stroke();
        }

        // Connections between particles
        particles.slice(i + 1).forEach(p2 => {
            const dx2 = p.x - p2.x;
            const dy2 = p.y - p2.y;
            const dist2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
            if (dist2 < 150) {
                ctx.strokeStyle = `rgba(79, 70, 229, ${0.3 * (1 - dist2 / 150)})`; // Indigo
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        });

        ctx.fillStyle = '#00FFFF';
        ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
      });

      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center">
      <canvas ref={canvasRef} className="absolute top-0 left-0 z-0" />
      
      <div className="z-10 text-center max-w-4xl px-6">
        {/* Boot Sequence Overlay */}
        <div className="absolute top-10 left-10 font-mono text-xs text-neon/60 space-y-1 text-left hidden md:block">
          {bootText.map((text, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {`> ${text}`}
            </motion.div>
          ))}
          <motion.div 
             animate={{ opacity: [0, 1, 0] }}
             transition={{ repeat: Infinity, duration: 0.8 }}
          >
            _
          </motion.div>
        </div>

        <motion.h1 
          className="glitch-text text-5xl md:text-8xl font-black mb-6 uppercase tracking-tight text-white"
          data-text="Electra"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.5, duration: 0.5, ease: "circOut" }}
        >
          Electra
        </motion.h1>

        <motion.p
          className="text-xl md:text-3xl text-gray-300 font-light mb-10 font-mono"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
        >
          Know the Kilowatt. <span className="text-neon font-bold">Master the Grid.</span>
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 3.5 }}
        >
             <button data-hoverable="true" onClick={() => document.getElementById('features')?.scrollIntoView({behavior: 'smooth'})} className="group relative px-8 py-4 bg-transparent border border-indigo-500 overflow-hidden">
                <div className="absolute inset-0 w-0 bg-indigo-600 transition-all duration-[250ms] ease-out group-hover:w-full opacity-20"></div>
                <span className="relative text-white font-mono tracking-widest text-sm group-hover:text-neon transition-colors">INITIATE_SEQUENCE_</span>
             </button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 flex flex-col items-center gap-2 z-10 opacity-50">
        <span className="text-[10px] tracking-[0.2em] text-white">SCROLL TO NAVIGATE</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon to-transparent animate-pulse"></div>
      </div>
    </section>
  );
};

export default Hero;