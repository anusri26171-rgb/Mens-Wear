import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function ContactPage() {
  const { showToast } = useStore();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Full name is required.';
    if (!form.email.trim()) {
      next.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Subject is required.';
    if (form.message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    showToast('Message sent! Our team will respond within 24 hours.');
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="bg-[#0B0B0B] text-white py-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#E50914]">
            GET IN TOUCH
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase mt-1">
            Contact <span className="text-[#E50914] italic">Us</span>
          </h1>
          <p className="text-sm text-neutral-300 mt-2">
            Questions about sizing, orders, or collaborations? Reach out to our team.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B0B0B] text-white rounded-2xl p-8 space-y-6">
            <h2 className="font-display text-2xl font-bold">
              BROZZO × GENZER Flagship
            </h2>
            <div className="space-y-4 text-sm text-neutral-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E50914] shrink-0 mt-0.5" />
                <span>100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#E50914] shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#E50914] shrink-0" />
                <span>support@brozzogenzer.demo</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-[#E50914] shrink-0" />
                <span>Mon – Sun: 10:00 AM – 9:00 PM IST</span>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-[#F3F3F3] rounded-2xl p-10 text-center space-y-4 border border-neutral-200">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-bold text-[#0B0B0B]">
                Thank You for Reaching Out!
              </h2>
              <p className="text-sm text-[#777777]">
                Your inquiry has been recorded in this V1.0 demo. We&apos;ll get back to
                you shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-2.5 bg-[#0B0B0B] text-white text-sm font-semibold rounded-md"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#F3F3F3] rounded-2xl p-6 sm:p-8 border border-neutral-200 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Vikram Sharma"
                    className="w-full bg-white border border-neutral-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914]"
                  />
                  {errors.name && (
                    <p className="text-xs text-[#E50914] mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-neutral-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#E50914] mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Order inquiry / Sizing help"
                  className="w-full bg-white border border-neutral-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914]"
                />
                {errors.subject && (
                  <p className="text-xs text-[#E50914] mt-1">{errors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0B0B0B] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you today?"
                  className="w-full bg-white border border-neutral-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#E50914]"
                />
                {errors.message && (
                  <p className="text-xs text-[#E50914] mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-[#E50914] hover:bg-[#C40812] text-white text-sm font-bold rounded-lg transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
