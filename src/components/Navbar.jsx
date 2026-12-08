import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { companyDetails } from '../data/content';

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About us', href: '#about' },
    { name: 'Technology & Solutions', href: '#services' },
    { name: 'Industries', href: '#industries' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'backdrop-blur-xl border-b shadow-2xl py-3.5'
          : 'bg-transparent py-5'
      }`}
      style={
        isScrolled
          ? { background: 'rgba(20, 33, 61, 0.94)', borderColor: 'rgba(244, 237, 224, 0.14)' }
          : {}
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div className="lg:flex-1 flex items-center">
            <a href="#home" className="flex items-center gap-3 group focus:outline-none">
              <div
                className="relative w-10 h-10 rounded-xl flex items-center justify-center p-[1.5px] shadow-glow-coral group-hover:scale-105 transition-transform duration-300"
                style={{ background: 'linear-gradient(135deg, #FF6B5B, #F4EDE0)' }}
              >
                <div className="w-full h-full rounded-[10px] flex items-center justify-center" style={{ background: '#14213D' }}>
                  <span className="font-extrabold text-xl" style={{ color: '#F4EDE0' }}>
                    R
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight" style={{ color: '#F4EDE0' }}>
                  {companyDetails.name}
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2 px-4 py-2 rounded-full border backdrop-blur-md"
            style={{ background: 'rgba(28, 45, 82, 0.72)', borderColor: 'rgba(244, 237, 224, 0.16)' }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-3.5 py-1.5 text-xs xl:text-sm font-medium rounded-full transition-all duration-200 hover:bg-white/10"
                style={{ color: '#F4EDE0' }}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex lg:flex-1 items-center justify-end gap-3">
            <button
              onClick={() => onOpenContact('navbar')}
              className="group relative inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-white rounded-xl transition-all duration-300 shadow-glow-coral hover:opacity-95 hover:-translate-y-0.5"
              style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
            >
              <span className="flex items-center gap-2">
                <span>Inquire Now</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border"
              style={{ color: '#F4EDE0', background: 'rgba(28, 45, 82, 0.85)', borderColor: 'rgba(244, 237, 224, 0.18)' }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-[68px] backdrop-blur-2xl border-b p-6 shadow-2xl transition-all"
          style={{ background: 'rgba(20, 33, 61, 0.98)', borderColor: 'rgba(244, 237, 224, 0.14)' }}
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-base font-medium rounded-lg transition-colors hover:bg-white/5"
                style={{ color: '#F4EDE0' }}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-4 mt-2 border-t flex flex-col gap-3" style={{ borderColor: 'rgba(244, 237, 224, 0.14)' }}>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact('mobile-menu');
                }}
                className="w-full py-3 px-4 rounded-xl text-white font-semibold text-center flex items-center justify-center gap-2 shadow-glow-coral"
                style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
              >
                <Sparkles className="w-4 h-4" />
                <span>Send Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
