import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Download, Share2, Copy, Check, Eye } from 'lucide-react';
import type { FrameTemplateId, GeneratorMode, PhotoTransform, UserBadgeData } from '../types';
import { renderToCanvas } from '../utils/canvasDrawer';

interface CanvasPreviewProps {
  mode: GeneratorMode;
  userImage: string | null;
  transform: PhotoTransform;
  setTransform: React.Dispatch<React.SetStateAction<PhotoTransform>>;
  template: FrameTemplateId;
  badgeData: UserBadgeData;
  onOpenShareModal: (dataUrl?: string) => void;
}

export const CanvasPreview: React.FC<CanvasPreviewProps> = ({
  mode,
  userImage,
  transform,
  setTransform,
  template,
  badgeData,
  onOpenShareModal,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loadedImgElement, setLoadedImgElement] = useState<HTMLImageElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [copied, setCopied] = useState(false);

  // Load image object whenever userImage dataUrl changes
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

  // Re-render canvas whenever any input changes
  useEffect(() => {
    if (canvasRef.current) {
      renderToCanvas({
        canvas: canvasRef.current,
        mode,
        userImage: loadedImgElement,
        transform,
        template,
        badgeData,
      }).then(() => {
        if (canvasRef.current) {
          const dataUrl = canvasRef.current.toDataURL('image/png');
          // Dynamically update OpenGraph image meta tags
          let ogImg = document.querySelector('meta[property="og:image"]');
          if (ogImg) ogImg.setAttribute('content', dataUrl);

          let twitterImg = document.querySelector('meta[name="twitter:image"]');
          if (twitterImg) twitterImg.setAttribute('content', dataUrl);
        }
      });
    }
  }, [mode, loadedImgElement, transform, template, badgeData]);

  // Mouse / Touch Dragging on Canvas for intuitiveness
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setTransform((prev) => ({
      ...prev,
      offsetX: prev.offsetX + dx * 1.5,
      offsetY: prev.offsetY + dy * 1.5,
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setIsDragging(false);

  // Download graphic as high-res PNG file
  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Trigger colorful celebratory confetti!
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00f2fe', '#ff4e50', '#f9d423', '#00f5a0', '#a855f7'],
    });

    const link = document.createElement('a');
    const filename =
      mode === 'PFP_FRAME'
        ? `HH_Goa_2026_PFP_${badgeData.handle || 'hacker'}.png`
        : `HH_Goa_2026_IDCard_${badgeData.name.replace(/\s+/g, '_') || 'badge'}.png`;

    link.download = filename;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  };

  // Copy PNG image directly to clipboard for instant pasting on Twitter
  const handleCopyImage = async () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    try {
      canvas.toBlob(async (blob) => {
        if (!blob) return;
        await navigator.clipboard.write([
          new ClipboardItem({
            [blob.type]: blob,
          }),
        ]);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      }, 'image/png');
    } catch (err) {
      console.warn('Clipboard image copy not supported on this browser context', err);
      // Fallback to opening share modal
      onOpenShareModal();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Live Preview Header */}
      <div className="w-full flex items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-bold font-grotesk text-slate-200">
            Live Preview
          </span>
          <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
            INSTANT
          </span>
        </div>
        <span className="text-xs text-slate-400 font-mono">
          {mode === 'PFP_FRAME' ? '1080 × 1080 Canvas' : '1080 × 1440 Canvas'}
        </span>
      </div>

      {/* Canvas Display Frame */}
      <div className="relative group max-w-full flex justify-center">
        <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-rose-500 to-amber-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500" />
        
        <div className="relative glass-panel rounded-3xl p-3 sm:p-4 border border-cyan-500/20 shadow-2xl">
          <canvas
            ref={canvasRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="w-full h-auto max-w-[340px] sm:max-w-[420px] rounded-2xl shadow-inner cursor-grab active:cursor-grabbing transition-transform"
          />
          <div className="text-[11px] text-slate-400 text-center mt-2 flex items-center justify-center gap-1">
            <span>💡 Tip: Click &amp; drag on preview to reposition photo</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="w-full max-w-md space-y-3">
        {/* Main Action: Download */}
        <button
          onClick={handleDownload}
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 text-slate-950 font-extrabold text-base font-outfit shadow-xl shadow-cyan-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
        >
          <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
          <span>Download High-Res Graphic</span>
        </button>

        {/* Secondary Actions: Share to X & Copy Image */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => {
              const dataUrl = canvasRef.current?.toDataURL('image/png');
              onOpenShareModal(dataUrl);
            }}
            className="py-3 px-4 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-cyan-400 text-white font-bold text-xs sm:text-sm font-grotesk flex items-center justify-center gap-2 hover:bg-slate-800 transition-all cursor-pointer"
          >
            <Share2 className="w-4 h-4 text-cyan-400" />
            <span>Share to X</span>
          </button>

          <button
            onClick={handleCopyImage}
            className="py-3 px-4 rounded-xl bg-slate-900/90 border border-slate-700 hover:border-purple-400 text-white font-bold text-xs sm:text-sm font-grotesk flex items-center justify-center gap-2 hover:bg-slate-800 transition-all cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span className="text-emerald-400">Copied Image!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-purple-400" />
                <span>Copy Image</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
