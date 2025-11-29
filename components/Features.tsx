import React, { useEffect, useState } from 'react';
import { BarChart, Bar, ResponsiveContainer, Cell } from 'recharts';
import { Activity, Shield, Zap, Cpu } from 'lucide-react';
import { analyzeGridData } from '../services/geminiService';

const mockMetricData = [
  { name: 'S1', value: 85 }, { name: 'S2', value: 92 }, { name: 'S3', value: 45 },
  { name: 'S4', value: 78 }, { name: 'S5', value: 99 }, { name: 'S6', value: 65 },
  { name: 'S7', value: 88 }, { name: 'S8', value: 72 }, { name: 'S9', value: 91 },
];

const Features: React.FC = () => {
  const [uptime, setUptime] = useState(99.999);
  const [load, setLoad] = useState(842);
  const [aiReport, setAiReport] = useState<string>("SYSTEM STANDBY. AWAITING ANALYSIS REQUEST.");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime(prev => {
        const diff = (Math.random() - 0.5) * 0.002;
        return Number((prev + diff).toFixed(4)); // Keep it somewhat stable
      });
      setLoad(prev => Math.floor(prev + (Math.random() - 0.5) * 10));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    setAiReport("ESTABLISHING SECURE LINK TO ELECTRA CORE...");
    
    // Simulate data package
    const currentMetrics = [
        { id: "GRID_N_01", status: "optimal", load_percent: 85 },
        { id: "GRID_S_04", status: "warning", load_percent: 94, anomaly: "High Frequency Harmonic" },
        { id: "SUB_EAST", status: "optimal", load_percent: 42 }
    ];

    const report = await analyzeGridData(currentMetrics);
    setAiReport(report);
    setIsAnalyzing(false);
  };

  return (
    <section id="features" className="w-full py-20 bg-neutral-900 border-b border-neutral-800 relative">
       {/* Background noise texture simulation */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

       <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-2">Real-Time Intelligence</h2>
            <p className="text-gray-400 font-mono">Live telemetry from deployed assets.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* KPI Cards */}
            <div className="md:col-span-3 space-y-4">
                <div className="bg-black border border-neutral-800 p-6 rounded-sm relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                      <Zap size={20} className="text-neon" />
                   </div>
                   <h4 className="text-xs text-gray-500 font-mono mb-2 uppercase tracking-widest">Grid Uptime</h4>
                   <div className="text-4xl font-mono text-white flex items-baseline">
                      {uptime.toFixed(3)}<span className="text-sm text-gray-500 ml-2">%</span>
                   </div>
                   <div className="w-full h-1 bg-neutral-800 mt-4 overflow-hidden">
                      <div className="h-full bg-neon animate-pulse" style={{width: '99%'}}></div>
                   </div>
                </div>

                <div className="bg-black border border-neutral-800 p-6 rounded-sm relative group">
                   <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                      <Activity size={20} className="text-indigo-500" />
                   </div>
                   <h4 className="text-xs text-gray-500 font-mono mb-2 uppercase tracking-widest">Active Load</h4>
                   <div className="text-4xl font-mono text-white flex items-baseline">
                      {load}<span className="text-sm text-gray-500 ml-2">MW</span>
                   </div>
                </div>

                <div className="bg-black border border-neutral-800 p-6 rounded-sm relative group">
                   <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
                      <Shield size={20} className="text-emerald-500" />
                   </div>
                   <h4 className="text-xs text-gray-500 font-mono mb-2 uppercase tracking-widest">Threat Level</h4>
                   <div className="text-2xl font-mono text-emerald-500 flex items-baseline">
                      SECURE
                   </div>
                   <p className="text-[10px] text-gray-600 mt-1">0 Anomalies Detected</p>
                </div>
            </div>

            {/* Main Dashboard Chart */}
            <div className="md:col-span-6 bg-black border border-neutral-800 p-6 rounded-sm flex flex-col">
               <div className="flex justify-between items-center mb-6">
                 <h3 className="text-sm font-mono text-gray-400">SUBSTATION_LOAD_DISTRIBUTION</h3>
                 <div className="flex gap-2">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] text-indigo-500">LIVE</span>
                 </div>
               </div>
               <div className="flex-1 min-h-[250px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockMetricData}>
                      <Bar dataKey="value" fill="#1f2937">
                        {mockMetricData.map((entry, index) => (
                          <Cell 
                            key={`cell-${index}`} 
                            fill={index === 4 ? '#00FFFF' : '#4F46E5'} 
                            className="hover:opacity-80 transition-opacity cursor-pointer"
                          />
                        ))}
                      </Bar>
                    </BarChart>
                 </ResponsiveContainer>
               </div>
               <div className="mt-4 flex justify-between text-[10px] font-mono text-gray-600">
                  <span>SCALE: 1:1000</span>
                  <span>REGION: NA-EAST-1</span>
               </div>
            </div>

            {/* AI Analyst Panel */}
            <div className="md:col-span-3 bg-neutral-900 border border-neutral-800 p-1 flex flex-col">
                <div className="bg-black h-full p-4 flex flex-col rounded-sm border border-neutral-800/50">
                   <div className="flex items-center gap-2 mb-4 border-b border-neutral-800 pb-2">
                      <Cpu size={16} className="text-neon" />
                      <h4 className="text-xs font-bold text-neon tracking-wider">AI_ANALYST</h4>
                   </div>
                   
                   <div className="flex-1 overflow-hidden relative">
                      <div className="font-mono text-[11px] leading-relaxed text-gray-300 h-full overflow-y-auto pr-2 custom-scrollbar">
                         {isAnalyzing ? (
                            <span className="animate-pulse">{aiReport}</span>
                         ) : (
                            // Typewriter effect could go here, but static for now is fine
                            <span>{aiReport}</span>
                         )}
                      </div>
                   </div>

                   <button 
                     data-hoverable="true"
                     onClick={handleRunAnalysis}
                     disabled={isAnalyzing}
                     className="mt-4 w-full py-2 bg-indigo-900/30 border border-indigo-500/50 text-indigo-400 text-xs font-mono hover:bg-indigo-500 hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase flex justify-center items-center gap-2"
                   >
                     {isAnalyzing ? 'Processing...' : 'Generate Report'}
                   </button>
                </div>
            </div>

          </div>
       </div>
    </section>
  );
};

export default Features;