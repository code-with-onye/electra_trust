import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Challenge from './components/Challenge';
import Features from './components/Features';
import Security from './components/Security';
import CaseStudies from './components/CaseStudies';

const App: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <Challenge />
      <Features />
      <Security />
      <CaseStudies />
      
      {/* Call to Action Section */}
      <section className="py-32 flex flex-col items-center justify-center bg-black relative">
        <div className="absolute inset-0 bg-indigo-950/10"></div>
        <h2 className="text-4xl md:text-6xl font-bold mb-8 text-center relative z-10">Ready to <br/><span className="text-neon">Command the Grid?</span></h2>
        
        <button 
           data-hoverable="true"
           className="relative z-10 px-10 py-5 bg-white/5 backdrop-blur-md border border-white/10 rounded-lg overflow-hidden group transition-all duration-300 hover:border-neon hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]"
        >
           <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-neon/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
           <span className="relative font-mono font-bold tracking-widest text-sm text-white group-hover:text-neon">REQUEST DEMO ACCESS</span>
        </button>
      </section>
    </Layout>
  );
};

export default App;