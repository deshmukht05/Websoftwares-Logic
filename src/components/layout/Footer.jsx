import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Globe,
} from 'lucide-react';
import navData from '../../api/navigation.json';

function GitHubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9h3.96v12H3V9Zm6.47 0h3.8v1.64h.05c.53-1 1.82-2.05 3.75-2.05 4.01 0 4.75 2.64 4.75 6.07V21h-3.96v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V21H9.47V9Z" />
    </svg>
  );
}

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function YouTubeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.5a3.02 3.02 0 0 0-2.12-2.14C19.5 3.85 12 3.85 12 3.85s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.5 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.5 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.5ZM9.6 15.5v-7l6.25 3.5-6.25 3.5Z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: 'GitHub', icon: GitHubIcon, href: '/projects' },
  { label: 'LinkedIn', icon: LinkedInIcon, href: '/about' },
  { label: 'Instagram', icon: InstagramIcon, href: '/about' },
  { label: 'YouTube', icon: YouTubeIcon, href: '/courses' },
  { label: 'Website', icon: Globe, href: '/' },
];

export default function Footer() {
  return (
    <footer className="bg-obsidian text-neutral-300 border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-3 space-y-5">
            <Link to="/" className="inline-flex items-center gap-2.5 text-white">
              <span className="w-10 h-10 rounded-xl bg-brand text-white flex items-center justify-center shrink-0">
                <Code2 className="w-5 h-5" />
              </span>
              <div className="leading-tight">
                <span className="block text-base font-extrabold tracking-tight">
                  Web Solutions
                </span>
                <span className="block text-[11px] font-medium text-neutral-400">
                  EdTech &amp; Software Studio
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-[13px] text-neutral-400 leading-relaxed">
              Live online IT training in web development, software testing, C, C++, and Python—paired
              with custom business websites and GST billing software built in Nagpur.
            </p>

            <div className="space-y-2.5 text-xs sm:text-[13px]">
              <a
                href="mailto:hello@websolutions.edu.in"
                className="flex items-center gap-2.5 font-semibold text-white hover:text-brand-light transition-colors"
              >
                <Mail className="w-4 h-4 text-brand shrink-0" />
                <span>hello@websolutions.edu.in</span>
              </a>
              <div className="flex items-center gap-2.5 text-neutral-300 font-medium">
                <MapPin className="w-4 h-4 text-brand shrink-0" />
                <span>Nagpur, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-2.5 text-neutral-400">
                <Clock className="w-4 h-4 text-brand shrink-0" />
                <span>Mon – Sat · 10:00 AM – 7:00 PM IST</span>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map(({ label, icon: Icon, href }) => (
                <Link
                  key={label}
                  to={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.03] hover:border-brand hover:bg-brand text-neutral-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </Link>
              ))}
            </div>
          </div>

          {/* Popular Courses */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-light mb-4">
              Popular Courses
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navData.footerPopularCourses.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-neutral-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1.5">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-1.5 font-bold text-white hover:text-brand-light transition-colors"
                >
                  <span>All courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links (2 Sub-Columns, includes Careers) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-light mb-4">
              Quick Links
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navData.footerQuickLinks.map((column, colIdx) => (
                <ul key={`ql-col-${colIdx}`} className="space-y-2.5">
                  {column.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.path}
                        className="text-neutral-300 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          {/* Visit Us / Studio Desk */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-brand-light">
              Visit Us
            </h3>
            <div className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed space-y-1">
              <p className="font-semibold text-white">Web Solutions</p>
              <p>Nagpur, Maharashtra, India</p>
              <p className="text-neutral-400">
                Live online mentor-led cohorts &amp; custom software development desk serving
                learners and businesses worldwide.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/20 hover:border-brand hover:bg-brand text-white text-xs font-semibold transition-colors"
            >
              <span>Get in touch</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <p className="text-xs text-neutral-400 leading-relaxed pt-1">
              Confirming a graduate credential?{' '}
              <Link
                to="/verify.html"
                className="font-semibold text-white underline underline-offset-4 hover:text-brand-light transition-colors"
              >
                Verify a certificate
              </Link>
            </p>
          </div>
        </div>

        {/* Bottom Legal / Meta Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p>
            &copy; 2026 Web Solutions, Nagpur. All rights reserved.{' '}
            <Link
              to="/privacy-policy"
              className="text-neutral-300 underline underline-offset-4 hover:text-brand-light transition-colors"
            >
              Privacy policy
            </Link>
          </p>
          <p>Nagpur, Maharashtra · Live online IT training &amp; software studio</p>
        </div>
      </div>
    </footer>
  );
}
