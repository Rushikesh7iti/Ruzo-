import React, { useState } from 'react';
import { Mail, X, Copy, Check, Sparkles } from 'lucide-react';
import { companyDetails } from '../data/content';

export default function CallModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(companyDetails.contactEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E172C]/85 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-md rounded-2xl border p-6 sm:p-8 shadow-2xl text-center"
        style={{ background: '#14213D', borderColor: 'rgba(244, 237, 224, 0.20)' }}
      >
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg transition-colors hover:opacity-80"
          style={{ color: '#F4EDE0', background: 'rgba(28, 45, 82, 0.85)' }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Email Icon */}
        <div
          className="w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto mb-5 shadow-lg"
          style={{ background: 'rgba(255, 107, 91, 0.14)', borderColor: 'rgba(255, 107, 91, 0.35)', color: '#FF6B5B' }}
        >
          <Mail className="w-8 h-8 animate-bounce" />
        </div>

        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[11px] font-semibold mb-3"
          style={{ background: 'rgba(28, 45, 82, 0.85)', borderColor: 'rgba(244, 237, 224, 0.16)', color: '#F4EDE0' }}
        >
          <Sparkles className="w-3 h-3" style={{ color: '#FF6B5B' }} />
          <span>DIRECT CONTACT</span>
        </div>

        <h3 className="text-xl sm:text-2xl font-bold mb-2" style={{ color: '#F4EDE0' }}>
          Contact Our Team
        </h3>

        <p className="text-xs sm:text-sm mb-6" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
          Reach out directly to our senior consultants. We are ready to assist your business across all technology goals.
        </p>

        {/* Highlighted Email Box */}
        <div
          className="p-4 rounded-xl border mb-6"
          style={{ background: '#1C2D52', borderColor: 'rgba(255, 107, 91, 0.35)' }}
        >
          <span className="text-[11px] uppercase tracking-widest font-semibold block mb-1" style={{ color: 'rgba(244, 237, 224, 0.65)' }}>
            Official Contact Email
          </span>
          <div className="text-lg sm:text-xl font-extrabold tracking-wide font-mono break-all" style={{ color: '#FF8A7D' }}>
            {companyDetails.contactEmail}
          </div>
        </div>

        {/* Actions: Direct Email & Copy */}
        <div className="space-y-3">
          <a
            href={companyDetails.contactMailLink}
            className="w-full py-3.5 px-6 rounded-xl text-white font-extrabold text-sm shadow-glow-coral transition-all flex items-center justify-center gap-2 hover:opacity-95"
            style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
          >
            <Mail className="w-4 h-4" />
            <span>Email {companyDetails.contactEmail}</span>
          </a>

          <button
            onClick={handleCopy}
            className="w-full py-3 px-6 rounded-xl font-semibold text-xs border transition-colors flex items-center justify-center gap-2 hover:bg-white/10"
            style={{ background: '#1C2D52', color: '#F4EDE0', borderColor: 'rgba(244, 237, 224, 0.16)' }}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" style={{ color: '#FF6B5B' }} />
                <span style={{ color: '#FF8A7D' }}>Email Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" style={{ color: 'rgba(244, 237, 224, 0.70)' }} />
                <span>Copy Email Address</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-6 pt-4 border-t text-xs" style={{ borderColor: 'rgba(244, 237, 224, 0.12)', color: 'rgba(244, 237, 224, 0.65)' }}>
          Our Ethos: <span className="font-semibold" style={{ color: '#F4EDE0' }}>{companyDetails.ethos}</span>
        </div>

      </div>
    </div>
  );
}
