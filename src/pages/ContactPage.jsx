import React, { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, Send } from 'lucide-react';
import Breadcrumb from '../components/common/Breadcrumb';
import HeroBackdrop from '../components/common/HeroBackdrop';
import heroContactBg from '../assets/hero-contact-bg.jpg';

const CONTACT_CHANNELS = [
  {
    id: 'email',
    icon: Mail,
    title: 'Email Us',
    detail: 'hello@websolutions.edu.in',
    note: 'Replies within 1 business day',
  },
  {
    id: 'location',
    icon: MapPin,
    title: 'Studio & Training Desk',
    detail: 'Nagpur, Maharashtra, India',
    note: 'Live online cohorts available worldwide',
  },
  {
    id: 'hours',
    icon: Clock,
    title: 'Support Hours',
    detail: 'Mon – Sat · 10:00 AM – 7:00 PM IST',
    note: 'Evening batch support for students',
  },
];

const INQUIRY_TOPICS = [
  'Live IT Training & Courses',
  'Business Website & SEO Project',
  'Custom Billing / ERP Software',
  'Certificate Verification Help',
  'Careers & Internships',
];

export default function ContactPage({ showToast }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
    showToast?.('Thanks! Your inquiry has been recorded.', 'success');
  };

  return (
    <div className="bg-neutral-100 min-h-[80vh] ws-animate-fade">
      {/* Twilight Studio Hero Header with Balanced Scrim & Staggered Fade-In */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-14 overflow-hidden">
        <HeroBackdrop image={heroContactBg} />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Contact' }]} className="mb-7" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1
                style={{ '--delay': '90ms' }}
                className="ws-hero-stagger text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.06] drop-shadow-[0_2px_16px_rgba(8,2,18,0.45)]"
              >
                Let&apos;s Talk{' '}
                <span className="font-display text-brand-light font-bold">
                  Software &amp; Training
                </span>
              </h1>
              <p
                style={{ '--delay': '190ms' }}
                className="ws-hero-stagger mt-3 text-neutral-200 text-sm sm:text-base leading-relaxed"
              >
                Questions about upcoming C/C++ or Full-Stack live cohorts, custom business software,
                or internships? Send us a note directly.
              </p>
            </div>

            <div
              style={{ '--delay': '260ms' }}
              className="ws-hero-stagger inline-flex items-center gap-2 px-4 py-2 rounded-full bg-obsidian/55 backdrop-blur-md border border-white/20 text-xs font-semibold text-neutral-100 shrink-0 self-start md:self-auto shadow-lg"
            >
              <span className="w-2 h-2 rounded-full bg-brand-light animate-pulse" />
              <span>Nagpur · IST Support Desk</span>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          {CONTACT_CHANNELS.map(({ id, icon: Icon, title, detail, note }) => (
            <div
              key={id}
              className="group bg-white rounded-2xl border border-neutral-300/90 border-l-4 border-l-brand p-5 shadow-md shadow-black/[0.06] hover:shadow-xl hover:shadow-black/10 hover:border-brand hover:-translate-y-0.5 flex items-start gap-4 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-obsidian group-hover:bg-brand text-white flex items-center justify-center shrink-0 shadow-sm transition-colors">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-extrabold text-obsidian">{title}</h2>
                <p className="text-sm font-semibold text-neutral-800 mt-0.5">{detail}</p>
                <p className="text-xs font-medium text-neutral-600 mt-0.5">{note}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-6 sm:p-8 shadow-md shadow-black/[0.06]">
          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-brand mx-auto" />
              <h2 className="text-xl font-extrabold text-obsidian">Message Received</h2>
              <p className="text-sm text-neutral-700 max-w-md mx-auto">
                Thank you, <strong>{form.name}</strong>. Our team will respond regarding{' '}
                <strong>{form.topic}</strong> at <strong>{form.email}</strong>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({ name: '', email: '', topic: INQUIRY_TOPICS[0], message: '' });
                }}
                className="mt-2 px-5 py-2.5 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="pb-3 border-b border-neutral-200">
                <h2 className="text-xl font-extrabold text-obsidian">Send an Inquiry</h2>
                <p className="text-xs font-medium text-neutral-600 mt-0.5">
                  Fill out the form below and our Nagpur desk will get back to you promptly.
                </p>
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-obsidian mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-obsidian mb-1.5">Topic</label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm font-medium text-obsidian bg-neutral-50/70 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
                >
                  {INQUIRY_TOPICS.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-obsidian mb-1.5">Message *</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your learning goals or software requirements..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 resize-none"
                />
              </div>

              <button
                type="submit"
                className="ws-btn-press inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
