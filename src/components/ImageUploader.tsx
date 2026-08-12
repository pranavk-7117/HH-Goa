import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles, Loader2 } from 'lucide-react';
import { processUploadedFile } from '../utils/heicConverter';
import { SAMPLE_AVATARS } from '../utils/sampleAvatars';

interface ImageUploaderProps {
  onImageSelected: (dataUrl: string) => void;
  currentImage: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processFile(file);
  };

  const processFile = async (file: File) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const dataUrl = await processUploadedFile(file);
      onImageSelected(dataUrl);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load image');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsHovered(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-bold font-grotesk text-slate-200 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-cyan-400" />
          1. Upload Photo
        </label>
        <span className="text-xs text-slate-400">Supports JPG, PNG, HEIC (iPhone)</span>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsHovered(true);
        }}
        onDragLeave={() => setIsHovered(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all p-6 text-center ${
          isHovered
            ? 'border-cyan-400 bg-cyan-500/10 scale-[1.01]'
            : currentImage
            ? 'border-cyan-500/30 bg-slate-900/60 hover:border-cyan-400/60'
            : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/70'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,.heic,.heif"
          onChange={handleFileChange}
          className="hidden"
        />

        {loading ? (
          <div className="py-8 flex flex-col items-center justify-center space-y-3">
            <Loader2 className="w-10 h-10 text-cyan-400 animate-spin" />
            <p className="text-sm font-semibold text-cyan-300">Processing photo...</p>
            <p className="text-xs text-slate-400">Converting HEIC/Optimizing format</p>
          </div>
        ) : (
          <div className="py-4 flex flex-col items-center justify-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/30 shadow-inner">
              <Upload className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-bold text-white">
                Click to upload <span className="text-slate-400 font-normal">or drag & drop</span>
              </p>
              <p className="text-xs text-slate-400 mt-1">Portrait, landscape or square photos handled automatically</p>
            </div>
          </div>
        )}
      </div>

      {errorMsg && <p className="text-xs text-rose-400 bg-rose-500/10 p-2.5 rounded-xl border border-rose-500/20">{errorMsg}</p>}

      {/* Preset Sample Avatars */}
      <div>
        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-2 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Or try with sample avatars:
        </div>
        <div className="grid grid-cols-4 gap-2">
          {SAMPLE_AVATARS.map((avatar) => (
            <button
              key={avatar.id}
              onClick={() => onImageSelected(avatar.url)}
              className="relative aspect-square rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-400/80 transition-all hover:scale-105 group"
            >
              <img src={avatar.url} alt={avatar.name} className="w-full h-full object-cover group-hover:brightness-110" />
              <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-transparent transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
