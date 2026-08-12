import React from 'react';
import { Palmtree, Sparkles, Layers } from 'lucide-react';
import type { GeneratorMode } from '../types';

interface NavbarProps {
  mode: GeneratorMode;
  setMode: (mode: GeneratorMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ mode, setMode }) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-cyan-500/20 backdrop-blur-xl bg-slate-950/85">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Clean Logo */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-400 p-0.5 shadow-md shadow-cyan-500/20">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Palmtree className="w-5 h-5 text-cyan-400 animate-pulse" />
            </div>
          </div>
          <div>
            <span className="font-outfit text-xl font-extrabold tracking-tight text-white">
              HH GOA <span className="text-cyan-400">2026</span>
            </span>
          </div>
        </div>

        {/* Format Selector Tabs */}
        <div className="flex items-center bg-slate-900/90 p-1 rounded-2xl border border-slate-800 space-x-1">
          <button
            onClick={() => setMode('BUILDER_CARD')}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              mode === 'BUILDER_CARD'
                ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Palmtree className="w-4 h-4 shrink-0" />
            <span>Format B: ID Card</span>
          </button>

          <button
            onClick={() => setMode('PFP_FRAME')}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              mode === 'PFP_FRAME'
                ? 'bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Format A: PFP Frame</span>
          </button>

          <button
            onClick={() => setMode('DUAL_BUNDLE')}
            className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              mode === 'DUAL_BUNDLE'
                ? 'bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-400 text-white shadow-md font-extrabold'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0 text-cyan-300" />
            <span className="font-bold">Dual Pack</span>
          </button>
        </div>

      </div>
    </header>
  );
};
