import React, { useEffect, useState } from 'react';
import { Clock, ExternalLink, CheckCircle2, Send } from 'lucide-react';

export const SubmissionBanner: React.FC = () => {
  // Calculate remaining time to August 13, 2026 23:59:59 IST
  const targetDate = new Date('2026-08-13T23:59:59+05:30').getTime();
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 24,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="glass-panel-glow rounded-3xl p-6 sm:p-8 border border-rose-500/30 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        {/* Left: Deadline Info */}
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-bold font-grotesk border border-rose-500/20">
            <Clock className="w-3.5 h-3.5 animate-spin" /> OFFICIAL SUBMISSION DEADLINE
          </div>
          <h3 className="font-outfit text-2xl sm:text-3xl font-extrabold text-white">
            11:59 PM IST, 13th August 2026
          </h3>
          <p className="text-xs sm:text-sm text-slate-300">
            Make sure to generate your graphics, test the download output, and submit your live link to the HH Goa shortlisting form.
          </p>
        </div>

        {/* Right: Live Countdown Ticker & Action Button */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center space-x-2 bg-slate-950/80 p-3 rounded-2xl border border-slate-800 font-mono text-center">
            <div className="px-2">
              <span className="text-xl sm:text-2xl font-extrabold text-rose-400">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-500 block">HOURS</span>
            </div>
            <span className="text-slate-600 font-bold text-xl">:</span>
            <div className="px-2">
              <span className="text-xl sm:text-2xl font-extrabold text-white">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-500 block">MINS</span>
            </div>
            <span className="text-slate-600 font-bold text-xl">:</span>
            <div className="px-2">
              <span className="text-xl sm:text-2xl font-extrabold text-cyan-400">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="text-[10px] text-slate-500 block">SECS</span>
            </div>
          </div>

          <a
            href="https://forms.gle/jM5hTaGvsrfEfixPA"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto py-3.5 px-6 rounded-2xl bg-gradient-to-r from-rose-500 to-amber-500 hover:from-rose-600 hover:to-amber-600 text-slate-950 font-extrabold text-sm font-outfit shadow-xl flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Open Submission Form</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Submission Readiness Checklist */}
      <div className="pt-4 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Upload photo (JPG/PNG/HEIC)</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Fill Name &amp; Stack Role</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Test Download &amp; X Share Flow</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Submit live link to Google Form</span>
        </div>
      </div>
    </section>
  );
};
