/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Layers, 
  Globe, 
  Settings, 
  ExternalLink, 
  ChevronRight,
  Zap,
  Shield,
  Database,
  MessageSquare,
  Share2,
  Code
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  ResponsiveContainer, 
  Tooltip, 
  XAxis, 
  YAxis 
} from 'recharts';
import { cn } from './lib/utils';

// --- Mock Data ---
const activityData = [
  { name: 'Mon', val: 400 },
  { name: 'Tue', val: 300 },
  { name: 'Wed', val: 600 },
  { name: 'Thu', val: 800 },
  { name: 'Fri', val: 500 },
  { name: 'Sat', val: 900 },
  { name: 'Sun', val: 700 },
];

const modules = [
  {
    id: 'solana',
    name: 'Solana Module',
    icon: Zap,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'border-purple-500/20',
    description: 'High-performance blockchain module for decentralized apps.',
    status: 'Operational',
    url: 'https://solana-module.aistudio.google'
  },
  {
    id: 'ethereum',
    name: 'Ethereum Module',
    icon: Shield,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    description: 'Smart contract execution environment and asset management.',
    status: 'Operational',
    url: 'https://ethereum-module.aistudio.google'
  },
  {
    id: 'canton',
    name: 'Canton Module',
    icon: Globe,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    description: 'Privacy-focused distributed ledger for enterprise networks.',
    status: 'Operational',
    url: 'https://canton-module.aistudio.google'
  }
];

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: { icon: any, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-4 py-3 rounded-lg transition-all duration-200 group",
      active 
        ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" 
        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
    )}
  >
    <Icon size={20} className={cn(active ? "text-indigo-400" : "text-slate-500 group-hover:text-slate-300")} />
    <span className="font-medium">{label}</span>
    {active && <motion.div layoutId="active-indicator" className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />}
  </button>
);

const ModuleCard = ({ module, onSelect }: { module: typeof modules[0], onSelect: () => void, key?: string }) => (
  <motion.div 
    whileHover={{ y: -4 }}
    className={cn(
      "p-6 rounded-2xl border bg-slate-900/40 backdrop-blur-sm transition-all duration-300",
      module.border
    )}
  >
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", module.bg)}>
        <module.icon className={module.color} size={24} />
      </div>
      <span className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
        {module.status}
      </span>
    </div>
    <h3 className="text-xl font-bold text-slate-100 mb-2">{module.name}</h3>
    <p className="text-slate-400 text-sm mb-6 leading-relaxed">
      {module.description}
    </p>
    
    <div className="h-24 mb-6">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={activityData}>
          <Line 
            type="monotone" 
            dataKey="val" 
            stroke={
              module.color.includes('purple') ? '#a855f7' : 
              module.color.includes('indigo') ? '#6366f1' : 
              module.color.includes('blue') ? '#3b82f6' : 
              '#10b981'
            } 
            strokeWidth={2} 
            dot={false} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>

    <button 
      onClick={onSelect}
      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition-colors border border-slate-700"
    >
      Manage Module <ChevronRight size={16} />
    </button>
  </motion.div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'reports'>('dashboard');
  const [selectedModule, setSelectedModule] = useState<typeof modules[0] | null>(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Accents */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <div className="flex h-screen overflow-hidden relative z-10">
        {/* Sidebar */}
        <aside className="w-72 border-r border-slate-800 bg-slate-950/80 backdrop-blur-md flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10 px-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(79,70,229,0.4)]">
              <Cpu className="text-white" size={22} />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-none">Token Architect</h1>
              <span className="text-[10px] text-slate-500 uppercase tracking-[0.2em]">Navigation System</span>
            </div>
          </div>

          <nav className="flex-1 space-y-2">
            <SidebarItem 
              icon={LayoutDashboard} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => { setActiveTab('dashboard'); setSelectedModule(null); }} 
            />
            <SidebarItem 
              icon={Layers} 
              label="Common Functions" 
              active={activeTab === 'reports'} 
              onClick={() => { setActiveTab('reports'); setSelectedModule(null); }} 
            />
          </nav>

          <div className="mt-auto pt-6 border-t border-slate-800 space-y-2">
            <SidebarItem icon={Settings} label="Settings" onClick={() => {}} />
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 mt-4">
              <p className="text-[10px] text-slate-500 uppercase font-bold mb-2">Current Session</p>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-medium">Active - Node 01</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto bg-slate-950/50">
          <header className="h-20 border-b border-slate-800 flex items-center justify-between px-10 sticky top-0 bg-slate-950/80 backdrop-blur-md z-20">
            <h2 className="text-xl font-semibold text-slate-100">
              {activeTab === 'dashboard' && (selectedModule ? `Module: ${selectedModule.name}` : 'Overview')}
              {activeTab === 'reports' && 'Common Functions Report'}
            </h2>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors">
                <Globe size={18} />
              </button>
              <div className="h-8 w-[1px] bg-slate-800 mx-2" />
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium text-slate-200">Admin User</p>
                  <p className="text-[10px] text-slate-500">Developer Access</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-slate-800" />
              </div>
            </div>
          </header>

          <div className="p-10 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && !selectedModule && (
                <motion.div 
                  key="dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                  {modules.map((m) => (
                    <ModuleCard key={m.id} module={m} onSelect={() => setSelectedModule(m)} />
                  ))}
                </motion.div>
              )}

              {activeTab === 'dashboard' && selectedModule && (
                <motion.div 
                  key="module-detail"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="flex items-center gap-4 mb-8">
                    <button 
                      onClick={() => setSelectedModule(null)}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
                    >
                      <ChevronRight size={20} className="rotate-180" />
                    </button>
                    <h3 className="text-2xl font-bold">{selectedModule.name}</h3>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                      <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800">
                        <h4 className="text-lg font-semibold mb-6 flex items-center gap-2">
                          <Globe className="text-indigo-400" size={20} /> Application Link
                        </h4>
                        <div className="bg-slate-950 p-8 rounded-xl border border-slate-800 flex flex-col items-center justify-center text-center space-y-6">
                          <div className={cn("p-4 rounded-2xl", selectedModule.bg)}>
                            <selectedModule.icon className={selectedModule.color} size={48} />
                          </div>
                          <div>
                            <h5 className="text-xl font-bold mb-2">{selectedModule.name}</h5>
                            <p className="text-slate-400 text-sm max-w-md">
                              Click the button below to launch the {selectedModule.name} application in a new tab.
                            </p>
                          </div>
                          <a 
                            href={selectedModule.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
                          >
                            Launch Application <ExternalLink size={18} />
                          </a>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-8">
                      <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-4">Module Stats</h4>
                        <div className="space-y-4">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400">Uptime</span>
                            <span className="text-emerald-400 font-mono">99.9%</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400">Latency</span>
                            <span className="text-indigo-400 font-mono">24ms</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-400">Requests</span>
                            <span className="text-slate-200 font-mono">1.2k / hr</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'reports' && (
                <motion.div 
                  key="reports"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  <div className="p-8 rounded-2xl bg-slate-900/50 border border-slate-800">
                    <h3 className="text-2xl font-bold mb-8">Common Functions & Session Report</h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <section className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
                            <MessageSquare className="text-indigo-400" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-2">1. Communication Extraction</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                              Move all cross-module notifications and chat functions to the Hub. 
                              Use a <code className="text-indigo-300">BroadcastChannel</code> API to allow 
                              real-time event synchronization between the Hub and its modules.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                            <Database className="text-purple-400" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-2">2. Session Persistence</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                              Implement a shared Firebase backend. By using the same Firebase project ID 
                              across all applications, user authentication and Firestore data can be 
                              accessed seamlessly as the user navigates between modules.
                            </p>
                          </div>
                        </div>
                      </section>

                      <section className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                            <Share2 className="text-emerald-400" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-2">3. Data Handover</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                              Use URL state parameters or <code className="text-emerald-300">window.postMessage</code> 
                              for lightweight data transfer. For example, passing a transaction hash from 
                              Solana to the Hub for global activity logging.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20">
                            <Code className="text-blue-400" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold mb-2">4. Shared UI Library</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                              Standardize the <code className="text-blue-300">/src/components/ui</code> folder. 
                              Exporting these as a shared library ensures that a button in Ethereum 
                              looks and behaves exactly like a button in Canton.
                            </p>
                          </div>
                        </div>
                      </section>
                    </div>

                    <div className="mt-10 p-6 rounded-xl bg-indigo-500/5 border border-indigo-500/10">
                      <h4 className="font-bold mb-4 flex items-center gap-2">
                        <Shield size={18} className="text-indigo-400" /> Implementation Roadmap
                      </h4>
                      <ul className="space-y-3 text-sm text-slate-400">
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          Step 1: Apply the standardization prompts to each module.
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          Step 2: Initialize a shared Firebase project for all 4 apps.
                        </li>
                        <li className="flex items-center gap-3">
                          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                          Step 3: Update the Hub to iframe the modules or link to them with Auth tokens.
                        </li>
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
}
