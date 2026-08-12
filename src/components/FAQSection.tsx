import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import type { FAQItem } from '../types';

const FAQS: FAQItem[] = [
  {
    question: 'Which formats are supported in this tool?',
    answer:
      'This web application supports BOTH Format A (PFP Profile Frame / Overlay) and Format B (Builder ID Badge Pass). You can switch between them in the header or use the Dual Bundle Studio mode to generate both graphics simultaneously.',
  },
  {
    question: 'Does this generator support iPhone HEIC photos?',
    answer:
      'Yes! iPhone photos (.heic / .heif) are automatically converted into crisp JPEG format right in your browser using client-side WebAssembly conversion.',
  },
  {
    question: 'How does the #FrameInGoa X (Twitter) sharing flow work?',
    answer:
      'Clicking "Share to X" launches a pre-filled tweet window containing the required #FrameInGoa and #HHGoa2026 hashtags. You can also click "Copy Image" to instantly paste your generated graphic directly into the tweet box on X.',
  },
  {
    question: 'Is my uploaded photo kept safe and private?',
    answer:
      '100% private. All photo processing, rotation, scaling, and canvas rendering happen entirely inside your local web browser. No photo is ever sent to an external server or saved in a database.',
  },
  {
    question: 'What image quality and resolution are generated?',
    answer:
      'Graphics are rendered at high DPI Retina resolution (1080x1080 for PFP Frames and 1080x1440 for Builder ID Cards), making them look exceptionally crisp on X, LinkedIn, and mobile screens.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="space-y-6 pt-12 border-t border-slate-800/80 max-w-4xl mx-auto">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold font-grotesk">
          <HelpCircle className="w-3.5 h-3.5" /> FREQUENTLY ASKED QUESTIONS
        </div>
        <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-white">
          Everything You Need To Know
        </h2>
        <p className="text-xs sm:text-sm text-slate-400">
          Got questions about the HH Goa 2026 Shortlisting Task? We've got answers.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="glass-panel rounded-2xl border border-slate-800 overflow-hidden transition-all"
            >
              <button
                onClick={() => toggle(idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-grotesk font-bold text-sm sm:text-base text-white hover:text-cyan-400 transition-colors"
              >
                <span>{faq.question}</span>
                {isOpen ? (
                  <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                )}
              </button>
              {isOpen && (
                <div className="px-4 pb-5 sm:px-5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
