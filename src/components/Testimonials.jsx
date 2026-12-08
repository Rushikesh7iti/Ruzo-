import React from 'react';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { testimonials, partnerBadges } from '../data/content';

export default function Testimonials() {
  return (
    <section className="py-24 relative border-t" style={{ background: '#14213D', borderColor: 'rgba(244, 237, 224, 0.12)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] uppercase tracking-[0.18em] font-semibold mb-4"
            style={{ background: 'rgba(28, 45, 82, 0.85)', borderColor: 'rgba(244, 237, 224, 0.18)', color: '#F4EDE0' }}
          >
            <Quote className="w-3.5 h-3.5" style={{ color: '#FF6B5B' }} />
            <span>EXECUTIVE ENDORSEMENTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight" style={{ color: '#F4EDE0' }}>
            Trusted by Leaders at <span className="text-gradient-brand">High-Growth Tech &amp; Enterprises</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
            Hear directly from engineering vice presidents, chief technology officers, and infrastructure leads who rely on Ruzo Enterprises.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="rounded-2xl border p-8 flex flex-col justify-between transition-all duration-300 shadow-xl hover:-translate-y-1"
              style={{ background: 'rgba(28, 45, 82, 0.72)', borderColor: 'rgba(244, 237, 224, 0.14)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255, 107, 91, 0.50)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(244, 237, 224, 0.14)'}
            >
              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 mb-6" style={{ color: '#FF6B5B' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-sm leading-relaxed italic mb-8" style={{ color: 'rgba(244, 237, 224, 0.88)' }}>
                  "{t.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="pt-5 border-t" style={{ borderColor: 'rgba(244, 237, 224, 0.12)' }}>
                <div className="text-sm font-bold" style={{ color: '#F4EDE0' }}>{t.author}</div>
                <div className="text-xs font-medium mt-0.5" style={{ color: '#FF8A7D' }}>{t.role}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Partner & Certifications Strip */}
        <div className="pt-12 border-t" style={{ borderColor: 'rgba(244, 237, 224, 0.12)' }}>
          <div className="text-center text-xs uppercase tracking-[0.2em] font-semibold mb-8" style={{ color: 'rgba(244, 237, 224, 0.65)' }}>
            Certified Cloud &amp; Security Compliance Standards
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {partnerBadges.map((badge, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border text-center flex flex-col items-center justify-center transition-all hover:-translate-y-0.5"
                style={{ background: 'rgba(28, 45, 82, 0.65)', borderColor: 'rgba(244, 237, 224, 0.14)' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255, 107, 91, 0.50)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(244, 237, 224, 0.14)'}
              >
                <ShieldCheck className="w-6 h-6 mb-2" style={{ color: '#FF6B5B' }} />
                <div className="text-xs font-bold" style={{ color: '#F4EDE0' }}>{badge.name}</div>
                <div className="text-[10px] mt-0.5" style={{ color: 'rgba(244, 237, 224, 0.65)' }}>{badge.label}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
