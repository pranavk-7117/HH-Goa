import { useState } from 'react';
import { Camera, Check, Heart, Layers3, Share2, Sparkles, Smartphone, WandSparkles, Zap } from 'lucide-react';
import { ImageUploader } from './components/ImageUploader';
import { CanvasPreview } from './components/CanvasPreview';
import { PhotoAdjuster } from './components/PhotoAdjuster';
import { ShareModal } from './components/ShareModal';
import type { FrameTemplateId, GeneratorMode, PhotoTransform, UserBadgeData } from './types';
import { SAMPLE_AVATARS } from './utils/sampleAvatars';

export function App() {
  const [mode, setMode] = useState<GeneratorMode>('PFP_FRAME');
  const [userImage, setUserImage] = useState<string | null>(SAMPLE_AVATARS[0].url);
  const [transform, setTransform] = useState<PhotoTransform>({ zoom: 1, offsetX: 0, offsetY: 0, rotation: 0, flipH: false });
  const [template] = useState<FrameTemplateId>('cyber_wave');
  const [shareOpen, setShareOpen] = useState(false);
  const [shareDataUrl, setShareDataUrl] = useState<string | null>(null);
  const [badgeData, setBadgeData] = useState<UserBadgeData>({
    name: 'Pranav Khandelwal',
    handle: '@pranavbuilds',
    role: 'Full Stack Developer',
    builderTitle: 'Ideas → Impact',
    track: 'BUILD EVERYTHING TRACK',
    badgeId: 'HHG-2026-031',
    theme: 'golden_hour',
    showHolo: true,
    stickers: ['GOA 2026'],
  });

  const openShare = (dataUrl?: string) => {
    setShareDataUrl(dataUrl ?? null);
    setShareOpen(true);
  };

  return (
    <div className="goa-page">
      <header className="site-header">
        <a className="brand" href="#top">
          <span className="brand-mark">HH</span>
          <span>
            <b>HH Goa 2026</b>
            <small>Build · Meet · Create · Together</small>
          </span>
        </a>
        <nav>
          <a href="#generator">Create</a>
          <a href="#builders">Our Builders</a>
          <a href="#event">Event</a>
          <a href="#faq">FAQ</a>
        </nav>
        <button className="frame-chip">
          <Sparkles size={16} fill="currentColor" /> #FrameInGoa
        </button>
      </header>

      <main id="top">
        {/* Hero Banner */}
        <section className="hero-banner">
          <div className="hero-copy">
            <p className="eyebrow">YOUR MOMENT. OUR GOA.</p>
            <h1>
              HH Goa 2026<br />
              Card Generator
            </h1>
            <p className="intro">
              Turn your photo into an official HH Goa 2026 branded frame or builder ID card and share it with the world.
            </p>
            <div className="hero-actions">
              <div>
                <Camera />
                <span>
                  <b>Upload</b>
                  <small>And get your branded card in seconds</small>
                </span>
              </div>
              <div>
                <Share2 />
                <span>
                  <b>Share</b>
                  <small>On X with a pre-filled caption</small>
                </span>
              </div>
            </div>
          </div>

          <div className="hero-message">
            Same People<br />
            <em>Bigger Impact</em>
            <small>Goa 2026</small>
          </div>

          <div className="hero-logo">
            <b>HH</b>
            <span>Goa</span>
            <strong>2026</strong>
            <small>CODE · COMMUNITY · IMPACT</small>
          </div>
        </section>

        {/* Generator Main Section */}
        <section className="generator" id="generator">
          {/* Top Mode Tabs */}
          <div className="mode-tabs">
            <button
              className={mode === 'PFP_FRAME' ? 'active' : ''}
              onClick={() => setMode('PFP_FRAME')}
            >
              <Layers3 />
              <b>1</b>
              <span>
                Profile Frame
                <small>Turn your photo into a HH Goa 2026 PFP</small>
              </span>
            </button>
            <button
              className={mode === 'BUILDER_CARD' ? 'active' : ''}
              onClick={() => setMode('BUILDER_CARD')}
            >
              <Camera />
              <b>2</b>
              <span>
                Builder ID Card
                <small>Add your details and get your custom card</small>
              </span>
            </button>
          </div>

          {/* 3 Column Workspace */}
          <div className="workspace">
            
            {/* LEFT COLUMN: Upload & Photo Crop Controls */}
            <div className="upload-column">
              <h2>Upload Your Photo</h2>
              <p>We'll handle the rest. No need to crop!</p>
              <div className="compact-uploader">
                <ImageUploader onImageSelected={setUserImage} currentImage={userImage} />
              </div>
              <div className="perks">
                <div>
                  <Zap />
                  <b>Fast</b>
                  <span>Results in seconds</span>
                </div>
                <div>
                  <Smartphone />
                  <b>Mobile friendly</b>
                  <span>Works great on your phone</span>
                </div>
                <div>
                  <Share2 />
                  <b>Ready to share</b>
                  <span>Download or post to X</span>
                </div>
              </div>
              <div className="script-line">
                Same People<br />
                Bigger Impact
              </div>

              {/* Photo Position & Crop Studio moved to Left Side below Same People Bigger Impact */}
              <div className="mt-5 text-left">
                <PhotoAdjuster transform={transform} setTransform={setTransform} />
              </div>
            </div>

            {/* CENTER COLUMN: Live Preview */}
            <div className="preview-column">
              <h3>Your Preview</h3>
              <p>This is what your frame/ID card will look like.</p>
              <CanvasPreview
                mode={mode}
                userImage={userImage}
                transform={transform}
                setTransform={setTransform}
                template={template}
                badgeData={badgeData}
                onOpenShareModal={openShare}
              />
            </div>

            {/* RIGHT COLUMN: Format Selector & Editable Details Form */}
            <div className="details-column">
              <h3>{mode === 'BUILDER_CARD' ? 'Try Format B: Builder ID Card' : 'Try Format A: Profile Frame'}</h3>

              {/* Mini Format Selector Cards */}
              <div className="mini-formats">
                <button
                  type="button"
                  className={mode === 'PFP_FRAME' ? 'selected' : ''}
                  onClick={() => setMode('PFP_FRAME')}
                >
                  {mode === 'PFP_FRAME' && (
                    <span className="badge-check">
                      <Check size={12} />
                    </span>
                  )}
                  <div className="w-8 h-8 rounded-full border-2 border-amber-500 bg-amber-50 flex items-center justify-center text-amber-600 font-bold text-xs shadow-xs">
                    PFP
                  </div>
                  <b>PFP Frame</b>
                  <small>(Perfect for X)</small>
                </button>

                <button
                  type="button"
                  className={mode === 'BUILDER_CARD' ? 'selected' : ''}
                  onClick={() => setMode('BUILDER_CARD')}
                >
                  {mode === 'BUILDER_CARD' && (
                    <span className="badge-check">
                      <Check size={12} />
                    </span>
                  )}
                  <div className="w-6 h-8 rounded border-2 border-sky-500 bg-sky-50 flex items-center justify-center text-sky-600 font-bold text-[10px] shadow-xs">
                    ID
                  </div>
                  <b>Builder ID Card</b>
                  <small>(With your details)</small>
                </button>
              </div>

              {/* Form Input Fields */}
              <label>
                Your Name <i>*</i>
                <input
                  type="text"
                  value={badgeData.name}
                  onChange={(e) => setBadgeData({ ...badgeData, name: e.target.value })}
                  placeholder="Pranav Khandelwal"
                />
              </label>

              {/* Allow User to TYPE any Stack / Role */}
              <label>
                Your Stack / Role <i>*</i>
                <input
                  type="text"
                  list="stack-role-suggestions"
                  value={badgeData.role}
                  onChange={(e) => setBadgeData({ ...badgeData, role: e.target.value })}
                  placeholder="e.g. Full Stack Developer"
                />
                <datalist id="stack-role-suggestions">
                  <option value="Full Stack Developer" />
                  <option value="Frontend Developer" />
                  <option value="Backend Architect" />
                  <option value="AI / ML Engineer" />
                  <option value="Product Designer" />
                  <option value="Web3 & Crypto Builder" />
                  <option value="DevOps & Infra Engineer" />
                  <option value="Founder & Creator" />
                </datalist>
              </label>

              <label>
                Your Builder Title <small>(optional)</small>
                <input
                  type="text"
                  value={badgeData.builderTitle}
                  onChange={(e) => setBadgeData({ ...badgeData, builderTitle: e.target.value })}
                  placeholder="Ideas → Impact 🚀"
                />
              </label>

              <button className="generate" onClick={() => openShare()}>
                <WandSparkles /> Generate My Card
              </button>
              <p className="form-note">No login. No signup. Just create and share!</p>
            </div>

          </div>
        </section>

        {/* Benefits Bar */}
        <section className="promise-bar" id="builders">
          <div>
            <Zap />
            <b>Fast &amp; Simple</b>
            <span>Upload → Choose → Get your card in seconds.</span>
          </div>
          <div>
            <Sparkles />
            <b>Truly Yours</b>
            <span>Your photo. Real details. Real me.</span>
          </div>
          <div>
            <Smartphone />
            <b>Built for Sharing</b>
            <span>Download and post to X with a ready-to-go caption.</span>
          </div>
          <div>
            <Heart />
            <b>Part of Something Bigger</b>
            <span>Be part of the community, the builders, the impact.</span>
          </div>
          <em>
            See you<br />
            in Goa!
          </em>
        </section>
      </main>

      <footer id="event">
        <span className="brand-mark">HH</span>
        <b>HH Goa 2026</b>
        <span>Build · Meet · Create · Together</span>
        <strong>#FrameInGoa</strong>
      </footer>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        mode={mode}
        badgeData={badgeData}
        canvasDataUrl={shareDataUrl}
      />
    </div>
  );
}

export default App;
