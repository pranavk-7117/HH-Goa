import React from 'react';
import { ZoomIn, ZoomOut, RotateCw, RefreshCw, Move, MoveLeft, MoveRight, MoveUp, MoveDown, FlipHorizontal } from 'lucide-react';
import type { PhotoTransform } from '../types';

interface PhotoAdjusterProps {
  transform: PhotoTransform;
  setTransform: React.Dispatch<React.SetStateAction<PhotoTransform>>;
}

export const PhotoAdjuster: React.FC<PhotoAdjusterProps> = ({ transform, setTransform }) => {
  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTransform((prev) => ({ ...prev, zoom: parseFloat(e.target.value) }));
  };

  const handleRotate = () => {
    setTransform((prev) => ({ ...prev, rotation: (prev.rotation + 90) % 360 }));
  };

  const handleFlipH = () => {
    setTransform((prev) => ({ ...prev, flipH: !prev.flipH }));
  };

  const handleNudge = (dx: number, dy: number) => {
    setTransform((prev) => ({
      ...prev,
      offsetX: prev.offsetX + dx,
      offsetY: prev.offsetY + dy,
    }));
  };

  const handleReset = () => {
    setTransform({ zoom: 1.0, offsetX: 0, offsetY: 0, rotation: 0, flipH: false });
  };

  return (
    <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold font-grotesk text-slate-300 flex items-center gap-1.5">
          <Move className="w-4 h-4 text-cyan-400" />
          Photo Position &amp; Crop Studio
        </span>
        <button
          onClick={handleReset}
          className="text-xs text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors"
        >
          <RefreshCw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Zoom Control */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-slate-400">
          <span className="flex items-center gap-1"><ZoomOut className="w-3.5 h-3.5" /> Zoom Out</span>
          <span className="font-mono text-cyan-400 font-bold">{Math.round(transform.zoom * 100)}%</span>
          <span className="flex items-center gap-1"><ZoomIn className="w-3.5 h-3.5" /> Zoom In</span>
        </div>
        <input
          type="range"
          min="0.5"
          max="3.0"
          step="0.05"
          value={transform.zoom}
          onChange={handleZoomChange}
          className="w-full accent-cyan-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
        />
      </div>

      {/* Pan & Rotate & Flip Nudge Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleNudge(-25, 0)}
            title="Pan Left"
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-all"
          >
            <MoveLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleNudge(25, 0)}
            title="Pan Right"
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-all"
          >
            <MoveRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleNudge(0, -25)}
            title="Pan Up"
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-all"
          >
            <MoveUp className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleNudge(0, 25)}
            title="Pan Down"
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl transition-all"
          >
            <MoveDown className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleFlipH}
            className={`px-3 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all ${
              transform.flipH
                ? 'bg-cyan-500 text-slate-950 font-extrabold'
                : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
            }`}
          >
            <FlipHorizontal className="w-3.5 h-3.5" /> Flip
          </button>

          <button
            onClick={handleRotate}
            className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all"
          >
            <RotateCw className="w-3.5 h-3.5" /> Rotate 90°
          </button>
        </div>
      </div>
    </div>
  );
};
