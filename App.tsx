import React, { useState } from 'react';
import { Atom, Activity, Map as MapIcon, Scale, Settings, Zap, ChevronRight, Cpu } from 'lucide-react';
import SimulationTab from './components/SimulationTab';
import LandscapeTab from './components/LandscapeTab';
import { MOLECULES, OPTIMIZERS, ANSATZ_TYPES } from './utils/quantumPhysics';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell 
} from 'recharts';

function App() {
  const [activeTab, setActiveTab] = useState('simulation');
  
  // Configuration State
  const [moleculeName, setMoleculeName] = useState(MOLECULES.H2.name);
  const selectedMolecule = Object.values(MOLECULES).find(m => m.name === moleculeName) || MOLECULES.H2;

  const [distance, setDistance] = useState(MOLECULES.H2.defaultDist);
  const [ansatz, setAnsatz] = useState(ANSATZ_TYPES[0]);
  const [optimizer, setOptimizer] = useState(OPTIMIZERS[0]);
  const [maxIter, setMaxIter] = useState(150);

  const handleMoleculeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newName = e.target.value;
    setMoleculeName(newName);
    const newMol = Object.values(MOLECULES).find(m => m.name === newName);
    if (newMol) {
      setDistance(newMol.defaultDist);
    }
  };

  // Comparison State
  const comparisonData = [
    { name: 'H₂ @ 0.74Å', energy: -1.137, type: 'Optimal' },
    { name: 'HeH⁺ @ 0.77Å', energy: -2.978, type: 'Optimal' },
    { name: 'LiH @ 1.60Å', energy: -7.882, type: 'Optimal' },
    { name: 'LiH @ 2.00Å', energy: -7.750, type: 'Stretched' }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="glass-panel border-b border-slate-800 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="absolute inset-0 bg-cyan-500 blur opacity-25 group-hover:opacity-50 transition-opacity rounded-full"></div>
                <div className="relative bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-cyan-400">
                  <Atom className="w-7 h-7 animate-spin-slow" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
                  Q<span className="text-cyan-400">ME</span> 
                  <span className="text-xs px-2 py-0.5 rounded border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 font-mono">v2.0</span>
                </h1>
                <p className="text-xs text-slate-400 font-medium tracking-wider uppercase">Quantum Molecular Explorer</p>
              </div>
            </div>
            
            <nav className="flex space-x-2 bg-slate-900/50 p-1.5 rounded-full border border-slate-800/50 backdrop-blur-sm">
              {[
                { id: 'simulation', label: 'SIMULATE', icon: Activity },
                { id: 'landscape', label: 'LANDSCAPE', icon: MapIcon },
                { id: 'compare', label: 'COMPARE', icon: Scale },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider transition-all duration-300
                    ${activeTab === tab.id 
                      ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-slate-800'}
                  `}
                >
                  <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-cyan-400' : ''}`} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar - Holographic Config Panel */}
          <aside className="lg:w-80 flex-shrink-0 space-y-6">
            <div className="glass-panel rounded-2xl overflow-hidden sticky top-28 border border-slate-800">
              <div className="p-4 bg-slate-900/80 border-b border-slate-800 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-violet-400" />
                <h2 className="font-bold text-sm tracking-wider text-slate-300 uppercase">System Parameters</h2>
              </div>
              
              <div className="p-6 space-y-6">
                {/* Molecule Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-cyan-500 uppercase tracking-widest">Molecule</label>
                  <div className="relative">
                    <select 
                      value={moleculeName}
                      onChange={handleMoleculeChange}
                      className="w-full bg-slate-950/50 border border-slate-700 text-slate-200 text-sm rounded-lg focus:ring-1 focus:ring-cyan-500 focus:border-cyan-500 block p-3 appearance-none hover:border-slate-600 transition-colors"
                    >
                      {Object.values(MOLECULES).map(m => (
                        <option key={m.symbol} value={m.name}>{m.name}</option>
                      ))}
                    </select>
                    <ChevronRight className="w-4 h-4 text-slate-500 absolute right-3 top-3.5 rotate-90 pointer-events-none" />
                  </div>
                </div>

                {/* Distance Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between items-end">
                    <label className="text-xs font-semibold text-cyan-500 uppercase tracking-widest">Bond Distance</label>
                    <span className="font-mono text-cyan-400 text-sm bg-cyan-950/30 px-2 py-1 rounded border border-cyan-900/50">
                      {distance.toFixed(2)} Å
                    </span>
                  </div>
                  <div className="relative h-2 bg-slate-800 rounded-full">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full opacity-70"
                      style={{ width: `${((distance - selectedMolecule.minDist) / (selectedMolecule.maxDist - selectedMolecule.minDist)) * 100}%` }}
                    />
                    <input 
                      type="range" 
                      min={selectedMolecule.minDist} 
                      max={selectedMolecule.maxDist} 
                      step="0.01"
                      value={distance}
                      onChange={(e) => setDistance(parseFloat(e.target.value))}
                      className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 border-2 border-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)] pointer-events-none"
                      style={{ left: `${((distance - selectedMolecule.minDist) / (selectedMolecule.maxDist - selectedMolecule.minDist)) * 100}%`, transform: 'translate(-50%, -50%)' }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>{selectedMolecule.minDist} Å</span>
                    <span>{selectedMolecule.maxDist} Å</span>
                  </div>
                </div>

                <div className="h-px bg-slate-800/50 my-4" />

                {/* Advanced Settings */}
                <div className="space-y-5">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Ansatz Circuit</label>
                    <div className="relative">
                      <select 
                        value={ansatz}
                        onChange={(e) => setAnsatz(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-700 text-slate-300 text-xs rounded-lg focus:ring-1 focus:ring-violet-500 focus:border-violet-500 p-2.5 appearance-none"
                      >
                        {ANSATZ_TYPES.map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                      <Settings className="w-3 h-3 text-slate-600 absolute right-3 top-3 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Optimizer</label>
                    <div className="relative">
                      <select 
                        value={optimizer}
                        onChange={(e) => setOptimizer(e.target.value)}
                        className="w-full bg-slate-950/50 border border-slate-700 text-slate-300 text-xs rounded-lg focus:ring-1 focus:ring-violet-500 focus:border-violet-500 p-2.5 appearance-none"
                      >
                        {OPTIMIZERS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                      <Zap className="w-3 h-3 text-slate-600 absolute right-3 top-3 pointer-events-none" />
                    </div>
                  </div>

                  <div className="space-y-2">
                     <div className="flex justify-between">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Max Iterations</label>
                      <span className="text-xs font-mono text-violet-400">{maxIter}</span>
                    </div>
                    <input 
                      type="range" 
                      min="50" 
                      max="400" 
                      step="10"
                      value={maxIter}
                      onChange={(e) => setMaxIter(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-violet-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            {activeTab === 'simulation' && (
              <SimulationTab 
                config={{
                  molecule: selectedMolecule.symbol, 
                  distance,
                  maxIter,
                  optimizer,
                  ansatz
                }} 
              />
            )}
            
            {activeTab === 'landscape' && (
              <LandscapeTab molecule={selectedMolecule} />
            )}

            {activeTab === 'compare' && (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="glass-panel p-8 rounded-2xl border border-slate-800 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-32 bg-violet-500/10 blur-3xl rounded-full -mr-16 -mt-16 pointer-events-none"></div>
                  
                  <div className="flex items-center gap-3 mb-2">
                    <Scale className="w-6 h-6 text-cyan-400" />
                    <h2 className="text-xl font-bold text-white tracking-wide">MOLECULAR COMPARISON</h2>
                  </div>
                  <p className="text-slate-400 text-sm mb-8 font-light">Analyzing ground state energy variance across configurations.</p>
                  
                  <div className="h-[400px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={comparisonData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fill: '#94a3b8', fontSize: 12}} 
                        />
                        <YAxis hide />
                        <RechartsTooltip 
                          cursor={{fill: 'rgba(56, 189, 248, 0.05)'}}
                          contentStyle={{ 
                            backgroundColor: '#0f172a', 
                            border: '1px solid #1e293b', 
                            borderRadius: '8px',
                            boxShadow: '0 0 20px rgba(0,0,0,0.5)'
                          }}
                          itemStyle={{ color: '#e2e8f0' }}
                        />
                        <Bar dataKey="energy" radius={[4, 4, 0, 0]}>
                          {comparisonData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={
                                entry.name.includes("LiH") ? "#6366f1" : // Indigo
                                entry.name.includes("HeH") ? "#d946ef" : // Fuchsia
                                "#06b6d4" // Cyan
                              }
                              className="opacity-80 hover:opacity-100 transition-opacity"
                              strokeWidth={0}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-8 overflow-hidden rounded-xl border border-slate-800/50">
                    <table className="min-w-full divide-y divide-slate-800">
                      <thead className="bg-slate-900/50">
                        <tr>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider">Configuration</th>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider">Energy (Ha)</th>
                          <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-500 uppercase tracking-wider">State</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/50 bg-slate-900/20">
                        {comparisonData.map((row, idx) => (
                          <tr key={idx} className="hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-cyan-50 font-mono">{row.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-400 font-mono">{row.energy.toFixed(4)}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase border ${
                                row.type === 'Optimal' 
                                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                                  : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                              }`}>
                                {row.type}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/80 backdrop-blur py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-2 opacity-50">
            <Atom className="w-4 h-4 text-cyan-500" />
            <span className="font-bold text-slate-500 text-xs tracking-widest uppercase">Quantum Molecule Explorer</span>
          </div>
          <p className="text-slate-600 text-[10px]">v2.0.4 • POWERED BY QISKIT BACKEND MOCKUP</p>
        </div>
      </footer>
    </div>
  );
}

export default App;