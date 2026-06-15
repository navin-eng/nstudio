'use client';

import { useState } from 'react';
import { Send, Phone, MessageSquare, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    source: 'WEBSITE',
    notes: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await fetch('http://localhost:5000/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({
          type: 'success',
          message: data.message || 'Thank you! Your inquiry was successfully received.',
        });
        setFormData({ name: '', email: '', phone: '', source: 'WEBSITE', notes: '' });
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Something went wrong. Please check your fields.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not connect to the server. Please check if backend is running.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 bg-brand-dark/40 px-6 border-t border-white/5">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Info Details */}
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold mb-6 font-sans">
              Let&apos;s Build Something <br />
              <span className="text-gradient-primary">Extraordinary Together</span>
            </h2>
            <p className="text-sm sm:text-base text-light-gray/60 leading-relaxed mb-8 max-w-lg">
              Have a digital project concept, visual branding mandate, or mobile development milestone? Fill out the form or reach out to our team directly.
            </p>

            {/* Quick Contact options */}
            <div className="space-y-6 mb-8">
              <div className="flex items-center space-x-4">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-primary-blue">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-xs text-light-gray/40 font-semibold uppercase tracking-wider">CALL US</span>
                  <span className="text-white font-medium">+977-9851000000</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <a
                  href="https://wa.me/9779851000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-emerald-500 hover:bg-emerald-500/10 transition-colors"
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
                <div>
                  <span className="block text-xs text-light-gray/40 font-semibold uppercase tracking-wider">WHATSAPP CHAT</span>
                  <a
                    href="https://wa.me/9779851000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white font-medium hover:underline hover:text-emerald-500 transition-colors"
                  >
                    Chat in Real-Time
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-panel p-8 rounded-3xl relative">
            <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">Send a Request</h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-light-gray/50 uppercase tracking-wider mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Ram Karki"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-primary-blue text-white placeholder-light-gray/35 transition-colors"
                />
              </div>

              {/* Email & Phone grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-light-gray/50 uppercase tracking-wider mb-2">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. ram@karki.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-primary-blue text-white placeholder-light-gray/35 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-light-gray/50 uppercase tracking-wider mb-2">Phone Number</label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +977-985..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-primary-blue text-white placeholder-light-gray/35 transition-colors"
                  />
                </div>
              </div>

              {/* Source Select */}
              <div>
                <label className="block text-xs font-semibold text-light-gray/50 uppercase tracking-wider mb-2">How did you hear about us?</label>
                <select
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-[#1A1A22] border border-white/10 text-sm focus:outline-none focus:border-primary-blue text-white transition-colors"
                >
                  <option value="WEBSITE">Website Form</option>
                  <option value="FACEBOOK">Facebook Ads</option>
                  <option value="INSTAGRAM">Instagram</option>
                  <option value="WHATSAPP">WhatsApp</option>
                  <option value="REFERRAL">Referral</option>
                  <option value="DIRECT_CALL">Direct Phone Call</option>
                </select>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-light-gray/50 uppercase tracking-wider mb-2">Brief Project scope</label>
                <textarea
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Outline your requirements, branding elements or web system details..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm focus:outline-none focus:border-primary-blue text-white placeholder-light-gray/35 transition-colors resize-none"
                />
              </div>

              {/* Feedback Alerts */}
              {status.type && (
                <div
                  className={`p-4 rounded-xl flex items-start space-x-3 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                      : 'bg-rose-500/10 border border-rose-500/20 text-rose-400'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-blue to-accent-purple font-semibold text-sm text-white shadow-lg hover:shadow-primary-blue/20 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 transition-all flex items-center justify-center space-x-2 cursor-pointer"
              >
                {loading ? (
                  <span>Sending Inquiry...</span>
                ) : (
                  <>
                    <span>Submit Request</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
