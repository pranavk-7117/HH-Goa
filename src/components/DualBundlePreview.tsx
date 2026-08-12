import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Download, Share2, Layers } from 'lucide-react';
import type { FrameTemplateId, PhotoTransform, UserBadgeData } from '../types';
import { renderToCanvas } from '../utils/canvasDrawer';

interface DualBundlePreviewProps {
  userImage: string | null;
  transform: PhotoTransform;
  setTransform: React.Dispatch<React.SetStateAction<PhotoTransform>>;
  template: FrameTemplateId;
  badgeData: UserBadgeData;
  onOpenShareModal: () => void;
}

export const DualBundlePreview: React.FC<DualBundlePreviewProps> = ({
  userImage,
  transform,
  template,
  badgeData,
  onOpenShareModal,
}) => {
  const pfpCanvasRef = useRef<HTMLCanvasElement>(null);
  const cardCanvasRef = useRef<HTMLCanvasElement>(null);
  const [loadedImgElement, setLoadedImgElement] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!userImage) {
      setLoadedImgElement(null);
      return;
    }
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = userImage;
    img.onload = () => setLoadedImgElement(img);
  }, [userImage]);

  useEffect(() => {
    // Render PFP Frame Canvas
    if (pfpCanvasRef.current) {
      renderToCanvas({
        canvas: pfpCanvasRef.current,
        mode: 'PFP_FRAME',
        userImage: loadedImgElement,
        transform,
        template,
        badgeData,
      });
    }

    // Render ID Card Canvas
    if (cardCanvasRef.current) {
      renderToCanvas({
        canvas: cardCanvasRef.current,
        mode: 'BUILDER_CARD',
        userImage: loadedImgElement,
        transform,
        template,
        badgeData,
      });
    }
  }, [loadedImgElement, transform, template, badgeData]);

  const handleDownloadBoth = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#00f2fe', '#ff4e50', '#f9d423', '#00f5a0', '#a855f7'],
    });

    // Download PFP
    if (pfpCanvasRef.current) {
      const link1 = document.createElement('a');
      link1.download = `HH_Goa_2026_PFP_${badgeData.handle || 'hacker'}.png`;
      link1.href = pfpCanvasRef.current.toDataURL('image/png', 1.0);
      link1.click();
    }

    // Download ID Card after short timeout
    setTimeout(() => {
      if (cardCanvasRef.current) {
        const link2 = document.createElement('a');
        link2.download = `HH_Goa_2026_IDCard_${badgeData.name.replace(/\s+/g, '_') || 'badge'}.png`;
        link2.href = cardCanvasRef.current.toDataURL('image/png', 1.0);
        link2.click();
      }
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-bold font-grotesk text-slate-200">
            Dual Bundle Live Preview (Both Formats)
          </span>
        </div>
        <span className="px-2.5 py-1 text-xs font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-full font-bold">
          2-IN-1 PACK
        </span>
      </div>

      {/* Side by side previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center justify-center">
        {/* PFP Frame Canvas */}
        <div className="glass-panel p-4 rounded-3xl border border-cyan-500/20 shadow-xl space-y-2 text-center">
          <span className="text-xs font-bold text-cyan-400 font-grotesk block">
            Format A: PFP Frame (1080x1080)
          </span>
          <canvas
            ref={pfpCanvasRef}
            className="w-full h-auto max-w-[280px] mx-auto rounded-2xl shadow-inner border border-slate-800"
          />
        </div>

        {/* Builder ID Card Canvas */}
        <div className="glass-panel p-4 rounded-3xl border border-rose-500/20 shadow-xl space-y-2 text-center">
          <span className="text-xs font-bold text-rose-400 font-grotesk block">
            Format B: Builder ID (1080x1440)
          </span>
          <canvas
            ref={cardCanvasRef}
            className="w-full h-auto max-w-[280px] mx-auto rounded-2xl shadow-inner border border-slate-800"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 max-w-lg mx-auto pt-2">
        <button
          onClick={handleDownloadBoth}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-teal-400 to-amber-400 text-slate-950 font-extrabold text-base font-outfit shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          <Download className="w-5 h-5" />
          <span>Download Both Graphics (Dual Pack)</span>
        </button>

        <button
          onClick={onOpenShareModal}
          className="w-full py-3 px-4 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-400 text-white font-bold text-sm font-grotesk flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Share2 className="w-4 h-4 text-cyan-400" />
          <span>Share Graphics to X (#FrameInGoa)</span>
        </button>
      </div>
    </div>
  );
};
