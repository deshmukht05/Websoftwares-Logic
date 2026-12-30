import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function LeadModalForm({ type = 'demo', subject, onClose, onSuccess }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');

  const isDemo = type === 'demo';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    onSuccess(
      isDemo
        ? `Free Demo booked for ${fullName}! Details will be sent to ${email}.`
        : `Free Quote request received for ${subject || 'your project'}!`
    );
  };

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-neutral-300"
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-brand-border bg-brand-soft shrink-0">
          <div className="pr-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              {isDemo ? 'Live Session Registration' : 'Project Estimate'}
            </span>
            <h2 className="text-xl font-extrabold text-obsidian mt-0.5">
              {isDemo ? 'Book Your Free Live Demo' : 'Request a Free Quote'}
            </h2>
            {subject && <p className="text-xs font-medium text-neutral-600 mt-0.5">Topic: {subject}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-obsidian hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your Full Name"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone / WhatsApp Number (optional)"
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
          />
          <textarea
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder={
              isDemo
                ? 'Any preferred batch timing or questions?'
                : 'Briefly describe your website or software goals...'
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 resize-none"
          />

          <div className="flex justify-end gap-2.5 pt-3 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              {isDemo ? 'Confirm Free Demo' : 'Submit Quote Request'}
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
