import React from 'react';
import { Sparkles, Check } from 'lucide-react';
import type { FrameTemplateId } from '../types';

interface FrameOptionsProps {
  selectedTemplate: FrameTemplateId;
  onSelectTemplate: (template: FrameTemplateId) => void;
}

const TEMPLATES: { id: FrameTemplateId; name: string; tag: string; bg: string }[] = [
  {
    id: 'cyber_wave',
    name: 'Cyber Wave',
    tag: 'Popular',
    bg: 'from-cyan-500 to-teal-500',
  },
  {
    id: 'sunset_vibe',
    name: 'Sunset Beach',
    tag: 'Tropical',
    bg: 'from-rose-500 to-amber-500',
  },
  {
    id: 'hacker_pass',
    name: 'Hacker HUD',
    tag: 'Cyberpunk',
    bg: 'from-cyan-400 to-blue-600',
  },
  {
    id: 'golden_vip',
    name: 'Golden VIP',
    tag: 'Exclusive',
    bg: 'from-amber-300 to-yellow-600',
  },
  {
    id: 'goa_sunburst',
    name: 'Goa Sunburst',
    tag: 'Retro Wave',
    bg: 'from-emerald-400 to-teal-500',
  },
];

export const FrameOptions: React.FC<FrameOptionsProps> = ({
  selectedTemplate,
  onSelectTemplate,
}) => {
  return (
    <div className="space-y-3">
      <label className="text-sm font-bold font-grotesk text-slate-200 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-cyan-400" />
        2. Select PFP Frame Template
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {TEMPLATES.map((tmpl) => {
          const isSelected = selectedTemplate === tmpl.id;
          return (
            <button
              key={tmpl.id}
              onClick={() => onSelectTemplate(tmpl.id)}
              className={`relative p-3.5 rounded-2xl border text-left transition-all ${
                isSelected
                  ? 'border-cyan-400 bg-cyan-500/10 shadow-lg shadow-cyan-500/10 scale-[1.02]'
                  : 'border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/80'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`w-3 h-3 rounded-full bg-gradient-to-r ${tmpl.bg}`}
                />
                {isSelected && (
                  <div className="w-4 h-4 rounded-full bg-cyan-400 text-slate-950 flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                )}
              </div>
              <p className="text-xs font-bold text-white">{tmpl.name}</p>
              <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{tmpl.tag}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
