import React from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, Printer } from 'lucide-react';
import brochuresData from '../../api/brochures.json';

export default function BrochureModal({ kind = 'courses', onClose }) {
  const brochure = brochuresData[kind] || brochuresData.courses;

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-lg w-full max-h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-neutral-300"
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-brand-border bg-brand-soft shrink-0">
          <div className="pr-4">
            <span className="text-xs font-bold uppercase tracking-wider text-brand">
              Printable Brochure
            </span>
            <h2 className="text-xl font-extrabold text-obsidian mt-0.5">{brochure.title}</h2>
            <p className="text-xs font-medium text-neutral-600 mt-0.5">{brochure.subtitle}</p>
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

        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {brochure.sections.map((sec) => (
            <div
              key={sec.heading}
              className="p-4 rounded-xl bg-neutral-50 border border-neutral-200 border-l-4 border-l-brand"
            >
              <h3 className="text-sm font-extrabold text-obsidian">{sec.heading}</h3>
              <ul className="mt-2.5 space-y-1.5">
                {sec.bullets.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-medium text-neutral-700"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="text-xs text-neutral-600 pt-1">{brochure.footer}</p>
        </div>

        <div className="px-6 py-4 border-t border-neutral-200 bg-white flex justify-end gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
