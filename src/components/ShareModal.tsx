import React, { useState } from 'react';
import { X as CloseIcon, Share2, Copy, Check, ExternalLink, Sparkles, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';
import type { GeneratorMode, UserBadgeData } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: GeneratorMode;
  badgeData: UserBadgeData;
  canvasDataUrl?: string | null;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  mode,
  badgeData,
  canvasDataUrl,
}) => {
  if (!isOpen) return null;

  const [shareTab, setShareTab] = useState<'IMAGE' | 'LINK'>('IMAGE');
  const [copiedText, setCopiedText] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Generate shareable URL with parameters
  const shareableUrl = `${window.location.origin}${window.location.pathname}?mode=${mode}&name=${encodeURIComponent(
    badgeData.name
  )}&handle=${encodeURIComponent(badgeData.handle)}&role=${encodeURIComponent(
    badgeData.role
  )}&title=${encodeURIComponent(badgeData.builderTitle)}&theme=${badgeData.theme}`;

  const defaultCaption =
    mode === 'PFP_FRAME'
      ? `Just updated my profile picture for HH Goa 2026! 🌴🚀 Excited to build with the best. Check it out! #FrameInGoa #HHGoa2026`
      : `Claimed my official Builder Pass for HH Goa 2026! 🌴🔥 Stack: ${badgeData.role} | Title: "${badgeData.builderTitle}". See you in Goa! #FrameInGoa #HHGoa2026`;

  const tweetWithTextUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(defaultCaption)}`;
  const tweetWithLinkUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${defaultCaption}\n\n${shareableUrl}`
  )}`;

  const handleCopyCaption = () => {
    navigator.clipboard.writeText(defaultCaption);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `HH Goa 2026 Builder Pass - ${badgeData.name}`,
          text: defaultCaption,
          url: shareableUrl,
        });
      } catch (err) {
        console.log('Share canceled', err);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-xl glass-panel-glow rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl border border-cyan-500/30">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <CloseIcon className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center border border-cyan-500/30">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-outfit text-xl font-bold text-white">Share to X (#FrameInGoa)</h3>
            <p className="text-xs text-slate-400">Post your HH Goa 2026 graphic on social media</p>
          </div>
        </div>

        {/* Tab Switcher: Direct Image vs Link Share */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setShareTab('IMAGE')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              shareTab === 'IMAGE' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Direct Image Attach</span>
          </button>
          <button
            onClick={() => setShareTab('LINK')}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              shareTab === 'LINK' ? 'bg-cyan-500 text-slate-950 shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Shareable Link (OG Preview)</span>
          </button>
        </div>

        {shareTab === 'IMAGE' ? (
          /* Tab 1: Direct Image Attach Flow */
          <div className="space-y-4">
            {/* Pre-filled Caption Box */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Pre-filled Caption:
                </span>
                <button
                  onClick={handleCopyCaption}
                  className="text-cyan-400 hover:underline flex items-center gap-1 font-mono text-[11px] cursor-pointer"
                >
                  {copiedText ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedText ? 'Copied Caption!' : 'Copy Caption'}
                </button>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 text-slate-200 text-xs font-mono leading-relaxed">
                {defaultCaption}
              </div>
            </div>

            {/* Step-by-step instructions */}
            <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 space-y-1">
              <p className="font-bold">⚡ How to attach image on X:</p>
              <ol className="list-decimal list-inside text-cyan-200/90 space-y-0.5 pl-1">
                <li>Click <strong>Download Image</strong> or <strong>Copy Image</strong></li>
                <li>Click <strong>Post on X</strong> below</li>
                <li>Paste / attach your generated graphic directly into your post!</li>
              </ol>
            </div>

            <a
              href={tweetWithTextUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-2xl bg-black hover:bg-slate-900 border border-slate-700 text-white font-extrabold text-sm font-outfit shadow-lg flex items-center justify-center gap-2 group transition-all"
            >
              <span>Post on X (Twitter)</span>
              <ExternalLink className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        ) : (
          /* Tab 2: Link Share with OG Card Preview */
          <div className="space-y-4">
            {/* Live OpenGraph Preview Card */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-300 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> OpenGraph (OG Image) Link Preview:
              </span>

              <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-900/90 text-left">
                {/* OG Image Preview Thumbnail */}
                {canvasDataUrl ? (
                  <div className="w-full h-44 bg-slate-950 flex items-center justify-center overflow-hidden border-b border-slate-800">
                    <img src={canvasDataUrl} alt="OG Graphic Preview" className="h-full object-contain" />
                  </div>
                ) : (
                  <div className="w-full h-32 bg-cyan-950/40 flex items-center justify-center border-b border-slate-800 text-xs text-cyan-400 font-mono">
                    [ Generated Graphic Thumbnail Preview ]
                  </div>
                )}

                {/* OG Text Metadata */}
                <div className="p-3.5 space-y-1">
                  <span className="text-[10px] text-slate-500 font-mono block">hhgoa2026.app</span>
                  <h4 className="font-bold text-sm text-white font-grotesk truncate">
                    HH Goa 2026 Builder Pass • {badgeData.name}
                  </h4>
                  <p className="text-xs text-slate-400 line-clamp-2">
                    Check out {badgeData.name}'s official HH Goa 2026 Builder Pass! Title: "{badgeData.builderTitle}". #FrameInGoa
                  </p>
                </div>
              </div>
            </div>

            {/* Copy Shareable Link Box */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={shareableUrl}
                className="flex-1 bg-slate-900 border border-slate-800 text-slate-300 rounded-xl px-3 py-2 text-xs font-mono truncate outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="px-3.5 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1 transition-all cursor-pointer"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied!' : 'Copy Link'}</span>
              </button>
            </div>

            <a
              href={tweetWithLinkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-6 rounded-2xl bg-black hover:bg-slate-900 border border-slate-700 text-white font-extrabold text-sm font-outfit shadow-lg flex items-center justify-center gap-2 group transition-all"
            >
              <span>Post Tweet with Link Preview</span>
              <ExternalLink className="w-4 h-4 text-cyan-400 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        )}

        {/* Native Web Share Fallback */}
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button
            onClick={handleNativeShare}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 font-bold text-xs font-grotesk flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>Use Mobile Web Share</span>
          </button>
        )}
      </div>
    </div>
  );
};
