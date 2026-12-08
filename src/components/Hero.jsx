import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Sparkles, CheckCircle2 } from 'lucide-react';
import { companyDetails } from '../data/content';

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-24 lg:pt-44 lg:pb-32 overflow-hidden" style={{ background: '#14213D' }}>
      {/* Refined atmospheric ambient lighting */}
      <div className="ambient-glow w-[560px] h-[560px] -top-36 left-1/2 -translate-x-1/2" style={{ background: 'rgba(255, 107, 91, 0.14)' }}></div>
      <div className="ambient-glow w-[420px] h-[420px] top-36 right-[-10%]" style={{ background: 'rgba(244, 237, 224, 0.10)' }}></div>
      <div className="ambient-glow w-[360px] h-[360px] top-64 left-[-6%]" style={{ background: 'rgba(255, 107, 91, 0.10)' }}></div>

      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(rgba(244, 237, 224, 0.55) 1px, transparent 1px)`,
          backgroundSize: '32px 32px'
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Hero Layout */}
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          
          {/* Top Pill */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border text-[11px] uppercase tracking-[0.18em] font-semibold mb-7 backdrop-blur-md"
            style={{ background: 'rgba(28, 45, 82, 0.85)', borderColor: 'rgba(244, 237, 224, 0.20)', color: '#F4EDE0' }}
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#FF6B5B' }}></span>
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#FF6B5B' }}></span>
            </span>
            <span>{companyDetails.name.toUpperCase()} TECHNOLOGY</span>
          </div>

          {/* Headline */}
          <div className="relative mb-7 flex flex-col items-center">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.12]" style={{ color: '#F4EDE0' }}>
              Support Consultant <br />
              <span className="text-gradient-brand">for your Business</span>
            </h1>
            {/* Accent bar */}
            <div
              className="h-1 w-40 rounded-full mt-5"
              style={{ background: 'linear-gradient(90deg, #FF6B5B, #F4EDE0)' }}
            ></div>
          </div>

          {/* Subtext */}
          <p className="text-base sm:text-xl max-w-3xl leading-relaxed mb-9" style={{ color: 'rgba(244, 237, 224, 0.82)' }}>
            {companyDetails.heroDescription}
          </p>

          {/* Ethos Callout */}
          <div
            className="w-full max-w-2xl p-5 mb-9 rounded-2xl border backdrop-blur-sm flex items-center justify-center gap-4 shadow-xl"
            style={{ background: 'linear-gradient(135deg, rgba(28, 45, 82, 0.85), rgba(20, 33, 61, 0.95))', borderColor: 'rgba(244, 237, 224, 0.18)' }}
          >
            <div className="p-3 rounded-xl shrink-0" style={{ background: 'rgba(255, 107, 91, 0.14)', color: '#FF6B5B' }}>
              <Zap className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-[11px] uppercase tracking-[0.2em] font-bold block mb-0.5" style={{ color: '#FF6B5B' }}>
                {companyDetails.ethosHeading}
              </span>
              <p className="text-lg sm:text-2xl font-extrabold tracking-tight" style={{ color: '#F4EDE0' }}>
                "{companyDetails.ethos}"
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-center w-full">
            <a
              href="#services"
              className="w-full sm:w-auto px-9 py-4 rounded-xl text-white font-semibold text-sm shadow-glow-coral transition-all duration-300 flex items-center justify-center gap-2 group hover:opacity-95 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
            >
              <span>Our Services &amp; Solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Core Pillars */}
          <div
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-12 pt-8 border-t w-full text-sm"
            style={{ borderColor: 'rgba(244, 237, 224, 0.14)', color: 'rgba(244, 237, 224, 0.78)' }}
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" style={{ color: '#FF6B5B' }} />
              <span>Experienced IT Consultants</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" style={{ color: '#F4EDE0' }} />
              <span>Cross-Industry Excellence</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: '#FF6B5B' }} />
              <span>Client Satisfaction Guaranteed</span>
            </div>
          </div>

        </div>

        {/* Stats Strip */}
        <div
          className="mt-16 pt-10 border-t grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
          style={{ borderColor: 'rgba(244, 237, 224, 0.14)' }}
        >
          {companyDetails.stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border transition-all duration-300 group text-center hover:-translate-y-1"
              style={{ background: 'rgba(28, 45, 82, 0.65)', borderColor: 'rgba(244, 237, 224, 0.14)' }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255, 107, 91, 0.55)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(244, 237, 224, 0.14)'}
            >
              <div className="text-3xl sm:text-4xl font-extrabold tracking-tight transition-colors" style={{ color: '#F4EDE0' }}>
                {stat.value}
              </div>
              <div className="text-sm font-semibold mt-1.5" style={{ color: '#FF8A7D' }}>
                {stat.label}
              </div>
              <div className="text-xs mt-1" style={{ color: 'rgba(244, 237, 224, 0.68)' }}>
                {stat.subtext}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
