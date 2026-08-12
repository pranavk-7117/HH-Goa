import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import type { UserBadgeData } from '../types';

interface ShowcaseGalleryProps {
  onLoadPreset: (preset: {
    photoUrl: string;
    badgeData: Partial<UserBadgeData>;
  }) => void;
}

const GALLERY_ITEMS = [
  {
    name: 'Aarav Sharma',
    handle: '@aarav_builds',
    role: '⚡ AI / ML & LLMs',
    title: 'CHIEF SHIPPING OFFICER 🚀',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    theme: 'cyan_cyber' as const,
    stickers: ['🌴 GOA 2026', '⚡ 10X HACKER'],
  },
  {
    name: 'Priya Patel',
    handle: '@priya_dev',
    role: '⛓️ Web3 & Crypto',
    title: 'ZERO-KNOWLEDGE ALCHEMIST 🔮',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    theme: 'sunset_glow' as const,
    stickers: ['🚀 SHIPPED IT', '🔥 SHIP EVERYTHING'],
  },
  {
    name: 'Rohan Verma',
    handle: '@rohan_vibe',
    role: '⚙️ Rust / Systems / Infra',
    title: 'CHAOS ENGINEER 💥',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    theme: 'neon_emerald' as const,
    stickers: ['☕ COFFEEMODE', '🌴 GOA 2026'],
  },
  {
    name: 'Ananya Gupta',
    handle: '@ananya_ui',
    role: '🎨 UI/UX & Product',
    title: 'PIXEL PERFECT CRAFTSPERSON 🎨',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    theme: 'golden_hour' as const,
    stickers: ['⚡ 10X HACKER', '🚀 SHIPPED IT'],
  },
];

export const ShowcaseGallery: React.FC<ShowcaseGalleryProps> = ({ onLoadPreset }) => {
  return (
    <section className="space-y-6 pt-10 border-t border-slate-800/80">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold font-grotesk mb-2">
            <Sparkles className="w-3.5 h-3.5" /> COMMUNITY SHOWCASE
          </div>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-white">
            Builder Wall of Fame
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Click any profile to try its graphic style in your live editor.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {GALLERY_ITEMS.map((item, idx) => (
          <div
            key={idx}
            className="glass-card rounded-2xl p-5 border border-slate-800 flex flex-col justify-between space-y-4 group hover:border-cyan-500/40 transition-all"
          >
            <div className="space-y-3">
              {/* Photo & Details */}
              <div className="flex items-center space-x-3">
                <img
                  src={item.photoUrl}
                  alt={item.name}
                  className="w-12 h-12 rounded-xl object-cover border border-cyan-400/40 shadow-md"
                />
                <div className="overflow-hidden">
                  <h4 className="font-outfit text-sm font-bold text-white truncate">
                    {item.name}
                  </h4>
                  <p className="font-mono text-xs text-cyan-400 truncate">{item.handle}</p>
                </div>
              </div>

              {/* Title Box */}
              <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 font-mono block">BUILDER TITLE</span>
                <p className="text-xs font-bold text-white font-grotesk truncate">{item.title}</p>
              </div>

              <div className="flex flex-wrap gap-1">
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-300 font-bold border border-cyan-500/20">
                  {item.role}
                </span>
              </div>
            </div>

            <button
              onClick={() =>
                onLoadPreset({
                  photoUrl: item.photoUrl,
                  badgeData: {
                    name: item.name,
                    handle: item.handle,
                    role: item.role,
                    builderTitle: item.title,
                    theme: item.theme,
                    stickers: item.stickers,
                  },
                })
              }
              className="w-full py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-cyan-500 hover:text-slate-950 text-slate-300 font-bold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <span>Try Profile</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};
