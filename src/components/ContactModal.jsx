import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, Mail, Sparkles } from 'lucide-react';
import { companyDetails, servicesData } from '../data/content';
import confetti from 'canvas-confetti';

export default function ContactModal({ isOpen, onClose, initialData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Managed IT Service',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialData?.service) {
      setFormData(prev => ({
        ...prev,
        service: initialData.service,
        message: initialData.scale
          ? `Blueprint Requested:\n- Service: ${initialData.service}\n- Scale: ${initialData.scale}\n- Model: ${initialData.timeline}\n- Est. Weeks: ~${initialData.estimatedWeeks} weeks\n- Team: ${initialData.recommendedTeam}`
          : prev.message
      }));
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF6B5B', '#F4EDE0', '#14213D']
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E172C]/85 backdrop-blur-md animate-fade-in">
      <div
        className="relative w-full max-w-xl rounded-2xl border p-6 sm:p-8 shadow-2xl max-h-[95vh] overflow-y-auto"
        style={{ background: '#14213D', borderColor: 'rgba(244, 237, 224, 0.20)' }}
      >
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg transition-colors hover:opacity-80"
          style={{ color: '#F4EDE0', background: 'rgba(28, 45, 82, 0.85)' }}
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: 'rgba(255, 107, 91, 0.16)', color: '#FF6B5B' }}
            >
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2" style={{ color: '#F4EDE0' }}>Inquiry Sent!</h3>
            <p className="text-sm max-w-sm mx-auto mb-6" style={{ color: 'rgba(244, 237, 224, 0.82)' }}>
              Our consulting team will review your requirements and respond promptly. "{companyDetails.ethos}"
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="px-6 py-2.5 rounded-xl text-white text-xs font-bold shadow-glow-coral"
              style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
            >
              Close
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] mb-2" style={{ color: '#FF6B5B' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{companyDetails.name} Technology • Consulting</span>
            </div>

            <h3 className="text-2xl font-bold mb-2" style={{ color: '#F4EDE0' }}>
              Inquire with Our Consultants
            </h3>

            <p className="text-xs sm:text-sm mb-6" style={{ color: 'rgba(244, 237, 224, 0.80)' }}>
              {companyDetails.heroDescription}
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#F4EDE0' }}>
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B5B]/40 placeholder-[#F4EDE0]/40"
                  style={{ background: '#1C2D52', borderColor: 'rgba(244, 237, 224, 0.16)', color: '#F4EDE0' }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#F4EDE0' }}>
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B5B]/40 placeholder-[#F4EDE0]/40"
                  style={{ background: '#1C2D52', borderColor: 'rgba(244, 237, 224, 0.16)', color: '#F4EDE0' }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#F4EDE0' }}>
                  Interested Service
                </label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B5B]/40"
                  style={{ background: '#1C2D52', borderColor: 'rgba(244, 237, 224, 0.16)', color: '#F4EDE0' }}
                >
                  {servicesData.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General IT Consulting">General IT Consulting</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: '#F4EDE0' }}>
                  Project Notes / Requirements
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your requirements or consulting needs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B5B]/40 font-sans placeholder-[#F4EDE0]/40"
                  style={{ background: '#1C2D52', borderColor: 'rgba(244, 237, 224, 0.16)', color: '#F4EDE0' }}
                ></textarea>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl text-white font-bold text-sm shadow-glow-coral flex items-center justify-center gap-2 transition-opacity hover:opacity-95"
                  style={{ background: 'linear-gradient(135deg, #FF6B5B, #E85A4A)' }}
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry</span>
                </button>
              </div>

              <div className="pt-3 border-t flex items-center justify-between text-xs" style={{ borderColor: 'rgba(244, 237, 224, 0.12)', color: 'rgba(244, 237, 224, 0.70)' }}>
                <span>Direct Contact:</span>
                <a
                  href={companyDetails.contactMailLink}
                  className="font-semibold flex items-center gap-1 hover:underline"
                  style={{ color: '#FF8A7D' }}
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>{companyDetails.contactEmail}</span>
                </a>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
