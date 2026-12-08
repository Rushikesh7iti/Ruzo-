import React from 'react';
import { Mail, ExternalLink } from 'lucide-react';
import { companyDetails, servicesData } from '../data/content';

export default function Footer() {
  return (
    <footer id="footer" className="border-t text-sm" style={{ background: '#14213D', borderColor: 'rgba(244, 237, 224, 0.14)', color: 'rgba(244, 237, 224, 0.72)' }}>
      
      {/* Top Email Bar */}
      <div className="border-b py-4" style={{ background: '#0E172C', borderColor: 'rgba(244, 237, 224, 0.10)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(255, 107, 91, 0.14)', color: '#FF6B5B' }}
            >
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-semibold" style={{ color: '#F4EDE0' }}>Contact Email: </span>
              <a href={companyDetails.contactMailLink} className="text-xs sm:text-sm hover:underline" style={{ color: '#FF8A7D' }}>
                {companyDetails.contactEmail}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-16 border-b" style={{ borderColor: 'rgba(244, 237, 224, 0.12)' }}>
          
          {/* Brand Info */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center p-[1.5px]"
                style={{ background: 'linear-gradient(135deg, #FF6B5B, #F4EDE0)' }}
              >
                <div
                  className="w-full h-full rounded-[9px] flex items-center justify-center font-extrabold text-lg"
                  style={{ background: '#14213D', color: '#F4EDE0' }}
                >
                  R
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight" style={{ color: '#F4EDE0' }}>
                  {companyDetails.name}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed mb-6" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
              {companyDetails.heroDescription}
            </p>

            <div className="p-4 rounded-xl border text-xs" style={{ background: 'rgba(28, 45, 82, 0.70)', borderColor: 'rgba(244, 237, 224, 0.16)', color: '#F4EDE0' }}>
              <div className="font-bold mb-1" style={{ color: '#FF6B5B' }}>Our Ethos:</div>
              <div className="italic font-medium" style={{ color: '#F4EDE0' }}>"{companyDetails.ethos}"</div>
            </div>
          </div>

          {/* Useful Links */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold mb-4" style={{ color: '#F4EDE0' }}>Useful Links</h4>
            <ul className="space-y-3 text-xs">
              {['Home:#home', 'About Us:#about', 'Services:#services'].map(item => {
                const [label, href] = item.split(':');
                return (
                  <li key={label}>
                    <a href={href} className="hover:underline transition-colors hover:text-white" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
                      {label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a
                  href={companyDetails.contactMailLink}
                  className="hover:underline transition-colors flex items-center gap-1"
                  style={{ color: '#FF8A7D' }}
                >
                  <span>Contact Us</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Services list */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold mb-4" style={{ color: '#F4EDE0' }}>Services</h4>
            <ul className="space-y-2.5 text-xs">
              {servicesData.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:underline transition-colors flex items-center gap-2 hover:text-white" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#FF6B5B' }}></span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs" style={{ color: 'rgba(244, 237, 224, 0.55)' }}>
          <div className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} {companyDetails.name}. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#FF6B5B' }}></span>
            <span className="font-mono text-[11px]" style={{ color: '#F4EDE0' }}>
              Our Ethos: <span style={{ color: '#FF8A7D' }}>{companyDetails.ethos}</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
