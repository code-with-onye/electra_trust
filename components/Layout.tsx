import React, { ReactNode } from 'react';
import CustomCursor from './CustomCursor';
import { Menu } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <>
      <CustomCursor />
      <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center mix-blend-difference text-white pointer-events-none">
         <div className="font-bold text-xl tracking-tighter pointer-events-auto cursor-none">ELECTRA</div>
         <button data-hoverable="true" className="pointer-events-auto p-2 hover:bg-white/10 rounded-full transition-colors">
            <Menu size={24} />
         </button>
      </nav>
      
      <main className="w-full min-h-screen bg-[#0A0A0A] text-white selection:bg-neon selection:text-black">
        {children}
      </main>

      <footer className="w-full py-12 bg-black border-t border-neutral-900 text-center">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-left">
               <h3 className="font-bold text-lg mb-1">ELECTRA</h3>
               <p className="text-xs text-gray-600 font-mono">© 2024 Grid Conductor Systems.</p>
            </div>
            <div className="flex gap-6 text-xs font-mono text-gray-500">
               <a href="#" data-hoverable="true" className="hover:text-neon transition-colors">PRIVACY</a>
               <a href="#" data-hoverable="true" className="hover:text-neon transition-colors">TERMS</a>
               <a href="#" data-hoverable="true" className="hover:text-neon transition-colors">STATUS</a>
            </div>
         </div>
      </footer>
    </>
  );
};

export default Layout;