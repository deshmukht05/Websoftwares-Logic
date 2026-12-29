import React from 'react';
import { Link } from 'react-router-dom';
import { Code2 } from 'lucide-react';
import navData from '../../api/navigation.json';

export default function Footer() {
  return (
    <footer className="bg-obsidian text-neutral-300 border-t border-brand/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-white">
              <Code2 className="w-6 h-6 text-brand" />
              <span className="text-lg font-bold">Web Solutions</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              EdTech coding startup &amp; software engineering studio building job-ready developers,
              business websites, and custom billing software.
            </p>
          </div>

          {navData.footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand mb-3">
                {col.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path} className="hover:text-brand-light transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand mb-3">
              Take the Next Step
            </h3>
            <p className="text-xs text-neutral-400 mb-3">
              Join our next live coding cohort or request a custom project quote.
            </p>
            <div className="space-y-2">
              <Link
                to="/courses"
                className="block text-center w-full py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-xs font-bold transition-colors"
              >
                Explore Courses
              </Link>
              <Link
                to="/contact"
                className="block text-center w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p>&copy; 2026 Web Solutions. All rights reserved.</p>
          <p>Semantic HTML5 · Canonical SEO · Protected Portal</p>
        </div>
      </div>
    </footer>
  );
}
