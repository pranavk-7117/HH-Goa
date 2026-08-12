import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ImageUploader } from './components/ImageUploader';
import { PhotoAdjuster } from './components/PhotoAdjuster';
import { FrameOptions } from './components/FrameOptions';
import { CardFields } from './components/CardFields';
import { CanvasPreview } from './components/CanvasPreview';
import { DualBundlePreview } from './components/DualBundlePreview';
import { ShowcaseGallery } from './components/ShowcaseGallery';
import { SubmissionBanner } from './components/SubmissionBanner';
import { FAQSection } from './components/FAQSection';
import { ShareModal } from './components/ShareModal';
import { Footer } from './components/Footer';
import type { FrameTemplateId, GeneratorMode, PhotoTransform, UserBadgeData } from './types';
import { SAMPLE_AVATARS } from './utils/sampleAvatars';
import { generateBadgeId, getRandomTitle } from './utils/titleGenerator';
import { Palmtree, Zap, ShieldCheck } from 'lucide-react';

export function App() {
  const [mode, setMode] = useState<GeneratorMode>('BUILDER_CARD');
  
  // Default user image initialized with sample avatar for instant live render
  const [userImage, setUserImage] = useState<string | null>(SAMPLE_AVATARS[0].url);

  // Photo transformation state (zoom, pan, rotation, flipH)
  const [transform, setTransform] = useState<PhotoTransform>({
    zoom: 1.0,
    offsetX: 0,
    offsetY: 0,
    rotation: 0,
    flipH: false,
  });

  // Selected frame template for Format A
  const [template, setTemplate] = useState<FrameTemplateId>('cyber_wave');

  // User badge data for Format B initialized with Indian name
  const [badgeData, setBadgeData] = useState<UserBadgeData>({
    name: 'Aarav Sharma',
    handle: '@aarav_builds',
    role: '⚡ AI / ML & LLMs',
    builderTitle: getRandomTitle(),
    track: 'BUILD EVERYTHING TRACK',
    badgeId: generateBadgeId(),
    theme: 'cyan_cyber',
    showHolo: true,
    stickers: ['🌴 GOA 2026', '🚀 SHIPPED IT'],
  });

  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareDataUrl, setShareDataUrl] = useState<string | null>(null);

  // Parse shared URL parameters on initial page load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has('name')) {
      setBadgeData((prev) => ({
        ...prev,
        name: params.get('name') || prev.name,
        handle: params.get('handle') || prev.handle,
        role: params.get('role') || prev.role,
        builderTitle: params.get('title') || prev.builderTitle,
        theme: (params.get('theme') as any) || prev.theme,
      }));
    }
    if (params.has('mode')) {
      const modeParam = params.get('mode');
      if (modeParam === 'PFP_FRAME' || modeParam === 'BUILDER_CARD' || modeParam === 'DUAL_BUNDLE') {
        setMode(modeParam);
      }
    }
  }, []);

  const handleOpenShare = (dataUrl?: string) => {
    if (dataUrl) setShareDataUrl(dataUrl);
    setIsShareModalOpen(true);
  };

  // Load preset data from showcase gallery
  const handleLoadPreset = (preset: { photoUrl: string; badgeData: Partial<UserBadgeData> }) => {
    setUserImage(preset.photoUrl);
    setTransform({ zoom: 1.0, offsetX: 0, offsetY: 0, rotation: 0, flipH: false });
    setBadgeData((prev) => ({ ...prev, ...preset.badgeData }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#070913] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-slate-950">
      
      {/* Header Bar */}
      <Navbar mode={mode} setMode={setMode} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold font-grotesk tracking-wide">
            <Zap className="w-3.5 h-3.5" />
            <span>HH GOA 2026 • OFFICIAL GRAPHIC STUDIO</span>
          </div>

          <h1 className="font-outfit text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
            Create Your Official{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-amber-400 bg-clip-text text-transparent">
              HH Goa 2026
            </span>{' '}
            {mode === 'PFP_FRAME'
              ? 'PFP Profile Frame'
              : mode === 'BUILDER_CARD'
              ? 'Builder Pass ID'
              : 'Dual Graphic Pack'}
          </h1>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Upload your photo, adjust crops, customize your stack &amp; title, and instantly export high-res graphics ready to share on X with{' '}
            <strong className="text-cyan-300 font-bold">#FrameInGoa</strong>.
          </p>

          {/* Quick Format Switch Banner */}
          <div className="pt-2 flex justify-center">
            <div className="inline-flex p-1 bg-slate-900/90 border border-slate-800 rounded-2xl gap-1">
              <button
                onClick={() => setMode('BUILDER_CARD')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'BUILDER_CARD'
                    ? 'bg-rose-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Format B: Builder ID Pass
              </button>

              <button
                onClick={() => setMode('PFP_FRAME')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'PFP_FRAME'
                    ? 'bg-cyan-400 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Format A: PFP Frame
              </button>

              <button
                onClick={() => setMode('DUAL_BUNDLE')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  mode === 'DUAL_BUNDLE'
                    ? 'bg-purple-500 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                ⚡ Both Formats (Dual Pack)
              </button>
            </div>
          </div>
        </div>

        {/* Generator Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
          
          {/* Left Column: Form & Adjustments (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6 border border-slate-800 shadow-xl">
              
              {/* Step 1: Upload Photo */}
              <ImageUploader onImageSelected={setUserImage} currentImage={userImage} />

              {/* Photo Adjuster (Zoom, Pan, Rotate, Flip) */}
              <PhotoAdjuster transform={transform} setTransform={setTransform} />

              <hr className="border-slate-800/80" />

              {/* Step 2: Format Specific Controls */}
              {mode === 'PFP_FRAME' ? (
                <FrameOptions
                  selectedTemplate={template}
                  onSelectTemplate={setTemplate}
                />
              ) : mode === 'BUILDER_CARD' ? (
                <CardFields
                  badgeData={badgeData}
                  setBadgeData={setBadgeData}
                />
              ) : (
                <div className="space-y-6">
                  <FrameOptions
                    selectedTemplate={template}
                    onSelectTemplate={setTemplate}
                  />
                  <CardFields
                    badgeData={badgeData}
                    setBadgeData={setBadgeData}
                  />
                </div>
              )}

            </div>
          </div>

          {/* Right Column: Live Canvas Preview & Actions (5 Cols) */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-cyan-500/20 shadow-2xl">
              {mode === 'DUAL_BUNDLE' ? (
                <DualBundlePreview
                  userImage={userImage}
                  transform={transform}
                  setTransform={setTransform}
                  template={template}
                  badgeData={badgeData}
                  onOpenShareModal={handleOpenShare}
                />
              ) : (
                <CanvasPreview
                  mode={mode}
                  userImage={userImage}
                  transform={transform}
                  setTransform={setTransform}
                  template={template}
                  badgeData={badgeData}
                  onOpenShareModal={handleOpenShare}
                />
              )}
            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white font-grotesk">Near-Instant Generation</h4>
              <p className="text-xs text-slate-400 mt-0.5">Zero loading screens. Pure real-time HTML5 2D canvas preview.</p>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <Palmtree className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white font-grotesk">100% On-Brand HH Goa</h4>
              <p className="text-xs text-slate-400 mt-0.5">Designed with tropical cyber neon vibes, palm accents &amp; badges.</p>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-white font-grotesk">Direct X Share Flow</h4>
              <p className="text-xs text-slate-400 mt-0.5">Pre-filled caption, image copy to clipboard &amp; #FrameInGoa tag.</p>
            </div>
          </div>
        </div>

        {/* Live Community Wall / Showcase Gallery */}
        <ShowcaseGallery onLoadPreset={handleLoadPreset} />

        {/* Submission Deadline & Form Link Banner */}
        <SubmissionBanner />

        {/* FAQ Section */}
        <FAQSection />

      </main>

      {/* Share Modal Popover */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        mode={mode === 'DUAL_BUNDLE' ? 'BUILDER_CARD' : mode}
        badgeData={badgeData}
        canvasDataUrl={shareDataUrl}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
export default App;
