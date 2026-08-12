import React from 'react';
import { Palmtree, ExternalLink, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950/90 mt-16 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-amber-400 p-0.5">
            <div className="w-full h-full bg-slate-950 rounded-[9px] flex items-center justify-center">
              <Palmtree className="w-4 h-4 text-cyan-400" />
            </div>
          </div>
          <div>
            <h4 className="font-outfit text-base font-bold text-white">
              HH GOA <span className="text-cyan-400">2026</span>
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Official Graphic &amp; Builder Pass Studio
            </p>
          </div>
        </div>

        {/* Middle Link to Form */}
        <div className="flex items-center gap-3">
          <a
            href="https://forms.gle/jM5hTaGvsrfEfixPA"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-cyan-300 font-bold text-xs transition-all"
          >
            <Send className="w-3.5 h-3.5 text-cyan-400" />
            <span>Submission Form</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </a>
        </div>

        {/* Right Hashtags */}
        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-cyan-400 font-bold">
            #FrameInGoa
          </span>
          <span className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-amber-400 font-bold">
            #HHGoa2026
          </span>
        </div>

      </div>
    </footer>
  );
};
