import React, { useState } from 'react';
import { Landmark, Wifi, Building2, Flame, Truck, Home, Factory, CheckCircle, ArrowRight, Shield } from 'lucide-react';
import { industriesData, companyDetails } from '../data/content';

const iconMap = { Landmark, Wifi, Building2, Flame, Truck, Home, Factory };

export default function Industries({ onIndustryInquire }) {
  const [activeTab, setActiveTab] = useState(industriesData[0].id);
  const activeIndustry = industriesData.find(i => i.id === activeTab) || industriesData[0];
  const IconComponent = iconMap[activeIndustry.icon] || Landmark;

  return (
    <section id="industries" className="py-24 relative border-t" style={{ background: '#F4EDE0', borderColor: 'rgba(20, 33, 61, 0.10)' }}>
      <div className="ambient-glow w-[450px] h-[450px] bottom-10 left-10" style={{ background: 'rgba(255, 107, 91, 0.10)' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] uppercase tracking-[0.18em] font-semibold mb-4"
            style={{ background: 'rgba(20, 33, 61, 0.06)', borderColor: 'rgba(20, 33, 61, 0.16)', color: '#14213D' }}
          >
            <Shield className="w-3.5 h-3.5" style={{ color: '#FF6B5B' }} />
            <span>INDUSTRY VERTICALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight" style={{ color: '#14213D' }}>
            Assisting Clients Across <span className="text-gradient-coral">All Key Industries</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg" style={{ color: 'rgba(20, 33, 61, 0.78)' }}>
            We deliver Information Technology Solutions and Professional Consulting Services across major verticals to help you successfully achieve your technology goals.
          </p>
        </div>

        {/* Industry Nav Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
          {industriesData.map((ind) => {
            const TabIcon = iconMap[ind.icon] || Landmark;
            const isActive = activeTab === ind.id;
            return (
              <button
                key={ind.id}
                onClick={() => setActiveTab(ind.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all"
                style={
                  isActive
                    ? { background: '#14213D', color: '#F4EDE0', boxShadow: '0 12px 28px -8px rgba(20, 33, 61, 0.35)', border: '1px solid #14213D', transform: 'scale(1.03)' }
                    : { background: '#FAF6EE', color: '#14213D', border: '1px solid rgba(20, 33, 61, 0.14)' }
                }
              >
                <TabIcon className="w-4 h-4" style={isActive ? { color: '#FF6B5B' } : { color: '#14213D' }} />
                <span>{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Industry Card */}
        <div
          className="rounded-2xl border p-8 lg:p-12 shadow-glow-navy"
          style={{ background: '#FAF6EE', borderColor: 'rgba(20, 33, 61, 0.12)' }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
                  style={{ background: '#14213D', color: '#F4EDE0' }}
                >
                  <IconComponent className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-[0.16em] font-semibold block" style={{ color: '#E04F40' }}>
                    Core Industry Vertical
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold" style={{ color: '#14213D' }}>{activeIndustry.name}</h3>
                </div>
              </div>

              <p className="text-base mb-6 leading-relaxed" style={{ color: 'rgba(20, 33, 61, 0.80)' }}>
                {activeIndustry.summary}
              </p>

              {/* Ethos */}
              <div
                className="p-4 rounded-xl border mb-6 flex items-center gap-3"
                style={{ background: '#F4EDE0', borderColor: 'rgba(20, 33, 61, 0.12)' }}
              >
                <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: '#FF6B5B' }}></div>
                <div className="text-sm font-semibold" style={{ color: '#14213D' }}>
                  <span style={{ color: '#E04F40' }}>Our Ethos: </span>"{companyDetails.ethos}"
                </div>
              </div>

              {/* Points */}
              <div className="space-y-3 mb-8">
                {activeIndustry.points.map((pt, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(20, 33, 61, 0.85)' }}>
                    <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#FF6B5B' }} />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => onIndustryInquire(activeIndustry.name)}
                className="px-6 py-3.5 rounded-xl text-white font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 group hover:-translate-y-0.5 shadow-glow-coral"
                style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
              >
                <span>Consult for {activeIndustry.name}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Right Column: Capabilities — Deep Navy contrast panel */}
            <div
              className="lg:col-span-5 p-6 sm:p-7 rounded-2xl border relative overflow-hidden shadow-xl"
              style={{ background: '#14213D', borderColor: 'rgba(244, 237, 224, 0.14)' }}
            >
              <div className="text-xs font-mono uppercase tracking-wider mb-4 flex items-center justify-between" style={{ color: 'rgba(244, 237, 224, 0.65)' }}>
                <span>Domain Service Capabilities</span>
                <span style={{ color: '#FF6B5B' }}>Supported</span>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {[
                  { label: 'IT Solutions', value: 'Software & Web/Mobile', color: '#FF8A7D' },
                  { label: 'Infrastructure', value: 'Data Centre & Cloud', color: '#F4EDE0' },
                  { label: 'Disaster Recovery', value: 'Business Continuity', color: '#FF8A7D' },
                  { label: 'Staff Augmentation', value: 'Contract IT Staffing', color: '#F4EDE0' },
                ].map((row, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-lg border flex items-center justify-between"
                    style={{ background: 'rgba(28, 45, 82, 0.70)', borderColor: 'rgba(244, 237, 224, 0.12)' }}
                  >
                    <span style={{ color: 'rgba(244, 237, 224, 0.75)' }}>{row.label}</span>
                    <span className="font-semibold" style={{ color: row.color }}>{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t text-[11px] text-center" style={{ borderColor: 'rgba(244, 237, 224, 0.12)', color: 'rgba(244, 237, 224, 0.65)' }}>
                Dedicated team of experienced consultants delivering both international &amp; local market expertise.
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
