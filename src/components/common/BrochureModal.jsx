import React from 'react';
import { X, CheckCircle2, Printer } from 'lucide-react';
import brochuresData from '../../api/brochures.json';

export default function BrochureModal({ kind = 'courses', onClose }) {
  const brochure = brochuresData[kind] || brochuresData.courses;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl ws-animate-fade relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-5">
          <div className="pr-8">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">
              Printable Brochure
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{brochure.title}</h2>
            <p className="text-xs text-slate-500 mt-1">{brochure.subtitle}</p>
          </div>

          <div className="space-y-4">
            {brochure.sections.map((sec) => (
              <div key={sec.heading} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="text-sm font-bold text-slate-900">{sec.heading}</h3>
                <ul className="mt-2 space-y-1.5">
                  {sec.bullets.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 border-t border-slate-100 pt-3">
            {brochure.footer}
          </p>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-100"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0B1736] hover:bg-blue-700 text-white text-sm font-bold"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save as PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
