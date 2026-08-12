import React from 'react';
import { UserCheck, Dices, Palette, Sparkles, Tag, Layers } from 'lucide-react';
import type { BadgeTheme, UserBadgeData } from '../types';
import { getRandomTitle, STACK_OPTIONS } from '../utils/titleGenerator';

interface CardFieldsProps {
  badgeData: UserBadgeData;
  setBadgeData: React.Dispatch<React.SetStateAction<UserBadgeData>>;
}

const THEME_OPTIONS: { id: BadgeTheme; name: string; gradient: string }[] = [
  { id: 'cyan_cyber', name: 'Cyan Cyber', gradient: 'from-cyan-400 to-blue-500' },
  { id: 'sunset_glow', name: 'Sunset Glow', gradient: 'from-rose-500 to-amber-500' },
  { id: 'neon_emerald', name: 'Neon Emerald', gradient: 'from-emerald-400 to-teal-500' },
  { id: 'golden_hour', name: 'Golden Hour', gradient: 'from-amber-300 to-yellow-500' },
  { id: 'midnight_purple', name: 'Midnight Electro', gradient: 'from-purple-500 to-indigo-600' },
];

const AVAILABLE_STICKERS = ['🌴 GOA 2026', '🚀 SHIPPED IT', '⚡ 10X HACKER', '☕ COFFEEMODE', '🔥 SHIP EVERYTHING'];

export const CardFields: React.FC<CardFieldsProps> = ({ badgeData, setBadgeData }) => {
  const handleRandomizeTitle = () => {
    setBadgeData((prev) => ({ ...prev, builderTitle: getRandomTitle() }));
  };

  const toggleSticker = (sticker: string) => {
    setBadgeData((prev) => {
      const exists = prev.stickers.includes(sticker);
      if (exists) {
        return { ...prev, stickers: prev.stickers.filter((s) => s !== sticker) };
      } else {
        if (prev.stickers.length >= 3) return prev; // max 3 stickers
        return { ...prev, stickers: [...prev.stickers, sticker] };
      }
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold font-grotesk text-slate-200 flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-rose-400" />
          2. Fill Builder Card Details
        </label>
        <span className="text-xs text-rose-400/80 font-mono">Format B: Badge Pass</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Name */}
        <div>
          <label className="text-xs font-semibold text-slate-400 block mb-1">Your Full Name</label>
          <input
            type="text"
            value={badgeData.name}
            onChange={(e) => setBadgeData({ ...badgeData, name: e.target.value })}
            placeholder="e.g. Aarav Sharma"
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-rose-400 text-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all"
          />
        </div>

        {/* X / Twitter Handle */}
        <div>
          <label className="text-xs font-semibold text-slate-400 block mb-1">X / Twitter Handle</label>
          <input
            type="text"
            value={badgeData.handle}
            onChange={(e) => setBadgeData({ ...badgeData, handle: e.target.value })}
            placeholder="e.g. @aarav_builds"
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-rose-400 text-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all font-mono"
          />
        </div>
      </div>

      {/* Role / Stack Selection */}
      <div>
        <label className="text-xs font-semibold text-slate-400 block mb-1 flex items-center gap-1">
          <Layers className="w-3.5 h-3.5 text-cyan-400" /> Stack &amp; Primary Role
        </label>
        <select
          value={badgeData.role}
          onChange={(e) => setBadgeData({ ...badgeData, role: e.target.value })}
          className="w-full bg-slate-900/80 border border-slate-800 focus:border-rose-400 text-white rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all cursor-pointer"
        >
          {STACK_OPTIONS.map((opt) => (
            <option key={opt} value={opt} className="bg-slate-900">
              {opt}
            </option>
          ))}
        </select>
      </div>

      {/* Generated Builder Title */}
      <div>
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs font-semibold text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Generated Builder Title
          </label>
          <button
            onClick={handleRandomizeTitle}
            className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 transition-colors"
          >
            <Dices className="w-3.5 h-3.5" /> Randomize Title
          </button>
        </div>
        <input
          type="text"
          value={badgeData.builderTitle}
          onChange={(e) => setBadgeData({ ...badgeData, builderTitle: e.target.value })}
          placeholder="e.g. CHIEF SHIPPING OFFICER"
          className="w-full bg-slate-900/80 border border-slate-800 focus:border-amber-400 text-amber-300 font-bold rounded-xl px-3.5 py-2.5 text-sm outline-none transition-all"
        />
      </div>

      {/* Badge Color Theme Picker */}
      <div>
        <label className="text-xs font-semibold text-slate-400 block mb-2 flex items-center gap-1">
          <Palette className="w-3.5 h-3.5 text-rose-400" /> Badge Color Theme
        </label>
        <div className="grid grid-cols-5 gap-2">
          {THEME_OPTIONS.map((theme) => {
            const isSelected = badgeData.theme === theme.id;
            return (
              <button
                key={theme.id}
                onClick={() => setBadgeData({ ...badgeData, theme: theme.id })}
                className={`h-10 rounded-xl bg-gradient-to-r ${theme.gradient} flex items-center justify-center transition-all ${
                  isSelected ? 'ring-2 ring-white scale-105 shadow-lg' : 'opacity-70 hover:opacity-100'
                }`}
                title={theme.name}
              />
            );
          })}
        </div>
      </div>

      {/* Holographic Toggle & Stickers */}
      <div className="pt-2 border-t border-slate-800/80 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-400" /> Holographic Sheen Effect
          </span>
          <button
            onClick={() => setBadgeData({ ...badgeData, showHolo: !badgeData.showHolo })}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
              badgeData.showHolo
                ? 'bg-purple-500 text-white shadow-md shadow-purple-500/20'
                : 'bg-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {badgeData.showHolo ? '✨ Holographic ON' : 'OFF'}
          </button>
        </div>

        {/* Sticker badges */}
        <div>
          <label className="text-xs font-semibold text-slate-400 block mb-1.5 flex items-center gap-1">
            <Tag className="w-3.5 h-3.5 text-emerald-400" /> Add Badge Stickers (Max 3)
          </label>
          <div className="flex flex-wrap gap-1.5">
            {AVAILABLE_STICKERS.map((stk) => {
              const active = badgeData.stickers.includes(stk);
              return (
                <button
                  key={stk}
                  onClick={() => toggleSticker(stk)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    active
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {stk}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
