import React from 'react';
import { Eye, Target, Compass, CheckCircle2, Award, Globe2 } from 'lucide-react';
import { companyDetails } from '../data/content';

export default function AboutVision({ onOpenContact }) {
  return (
    <section id="about" className="py-24 relative overflow-hidden border-t" style={{ background: '#14213D', borderColor: 'rgba(244, 237, 224, 0.12)' }}>
      <div className="ambient-glow w-[500px] h-[500px] top-1/3 right-10" style={{ background: 'rgba(255, 107, 91, 0.10)' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] uppercase tracking-[0.18em] font-semibold mb-4"
            style={{ background: 'rgba(28, 45, 82, 0.85)', borderColor: 'rgba(244, 237, 224, 0.18)', color: '#F4EDE0' }}
          >
            <Compass className="w-3.5 h-3.5" style={{ color: '#FF6B5B' }} />
            <span>{companyDetails.aboutHeading}</span>
          </div>
          
          <div className="text-xl sm:text-2xl font-light mb-2" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
            {companyDetails.aboutSubHeading}
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight" style={{ color: '#F4EDE0' }}>
            Innovative IT Solutions and <br />
            <span className="text-gradient-brand">Expert Consulting Services</span>
          </h2>
        </div>

        {/* About Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Main narrative */}
          <div
            className="lg:col-span-8 rounded-2xl border p-8 sm:p-10 flex flex-col justify-between space-y-6"
            style={{ background: 'rgba(28, 45, 82, 0.72)', borderColor: 'rgba(244, 237, 224, 0.14)' }}
          >
            <div className="space-y-4 text-sm sm:text-base leading-relaxed" style={{ color: 'rgba(244, 237, 224, 0.85)' }}>
              <p>{companyDetails.aboutParagraphs[0]}</p>
              <p>{companyDetails.aboutParagraphs[1]}</p>
              <p
                className="p-4 rounded-xl font-medium text-sm border"
                style={{ background: 'rgba(255, 107, 91, 0.08)', borderColor: 'rgba(255, 107, 91, 0.30)', color: '#F4EDE0' }}
              >
                "{companyDetails.aboutParagraphs[2]}"
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t" style={{ borderColor: 'rgba(244, 237, 224, 0.12)' }}>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(244, 237, 224, 0.10)', color: '#F4EDE0' }}
                >
                  <Globe2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs" style={{ color: 'rgba(244, 237, 224, 0.62)' }}>Market Reach</div>
                  <div className="text-sm font-bold" style={{ color: '#F4EDE0' }}>Global &amp; Regional</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: 'rgba(255, 107, 91, 0.14)', color: '#FF6B5B' }}
                >
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs" style={{ color: 'rgba(244, 237, 224, 0.62)' }}>Ethos Guarantee</div>
                  <div className="text-sm font-bold" style={{ color: '#F4EDE0' }}>{companyDetails.ethos}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlight banner — Cream contrast card */}
          <div
            className="lg:col-span-4 rounded-2xl border p-8 flex flex-col justify-between shadow-2xl"
            style={{ background: '#F4EDE0', borderColor: 'rgba(244, 237, 224, 0.40)' }}
          >
            <div>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] font-bold block mb-3" style={{ color: '#E04F40' }}>
                OUR COMMITMENT
              </span>
              <h3 className="text-xl font-bold mb-4" style={{ color: '#14213D' }}>
                Preferred Partner Across Industries
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'rgba(20, 33, 61, 0.78)' }}>
                With a specialized skilled team of IT Consultants offering both international expertise and deep regional understanding, we ensure your technology deliverables exceed expectations every step of the way.
              </p>
            </div>

            <button
              onClick={() => onOpenContact('about-consult')}
              className="w-full py-3.5 px-4 rounded-xl text-white font-semibold text-xs shadow-glow-coral text-center transition-all hover:opacity-95 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
            >
              Consult with Our Team
            </button>
          </div>

        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Vision Card */}
          <div
            className="rounded-2xl p-8 sm:p-10 border shadow-xl relative transition-all hover:-translate-y-1"
            style={{ background: 'rgba(28, 45, 82, 0.75)', borderColor: 'rgba(244, 237, 224, 0.16)' }}
          >
            <div
              className="w-12 h-12 rounded-xl border flex items-center justify-center mb-6"
              style={{ background: 'rgba(255, 107, 91, 0.12)', borderColor: 'rgba(255, 107, 91, 0.30)', color: '#FF6B5B' }}
            >
              <Eye className="w-6 h-6" />
            </div>
            
            <span className="text-xs font-mono uppercase tracking-[0.18em] font-semibold block mb-2" style={{ color: '#FF8A7D' }}>
              Our Vision
            </span>
            
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#F4EDE0' }}>Our Vision</h3>
            
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'rgba(244, 237, 224, 0.85)' }}>
              "{companyDetails.vision}"
            </p>

            <div className="mt-6 pt-6 border-t flex items-center gap-2 text-xs" style={{ borderColor: 'rgba(244, 237, 224, 0.12)', color: 'rgba(244, 237, 224, 0.70)' }}>
              <CheckCircle2 className="w-4 h-4" style={{ color: '#FF6B5B' }} />
              <span>Customer-Focused Global IT Organization</span>
            </div>
          </div>

          {/* Mission Card */}
          <div
            className="rounded-2xl p-8 sm:p-10 border shadow-xl relative transition-all hover:-translate-y-1"
            style={{ background: 'rgba(28, 45, 82, 0.75)', borderColor: 'rgba(244, 237, 224, 0.16)' }}
          >
            <div
              className="w-12 h-12 rounded-xl border flex items-center justify-center mb-6"
              style={{ background: 'rgba(244, 237, 224, 0.10)', borderColor: 'rgba(244, 237, 224, 0.25)', color: '#F4EDE0' }}
            >
              <Target className="w-6 h-6" />
            </div>
            
            <span className="text-xs font-mono uppercase tracking-[0.18em] font-semibold block mb-2" style={{ color: '#FF8A7D' }}>
              Our Mission
            </span>
            
            <h3 className="text-2xl font-bold mb-4" style={{ color: '#F4EDE0' }}>Our Mission</h3>
            
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'rgba(244, 237, 224, 0.85)' }}>
              "{companyDetails.mission}"
            </p>

            <div className="mt-6 pt-6 border-t flex items-center gap-2 text-xs" style={{ borderColor: 'rgba(244, 237, 224, 0.12)', color: 'rgba(244, 237, 224, 0.70)' }}>
              <CheckCircle2 className="w-4 h-4" style={{ color: '#FF6B5B' }} />
              <span>Retaining Talent &amp; Reducing Overall Costs</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
