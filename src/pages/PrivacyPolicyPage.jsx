import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CalendarClock,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ListChecks,
} from 'lucide-react';
import policyData from '../api/privacyPolicy.json';
import Breadcrumb from '../components/common/Breadcrumb';
import ScrollReveal from '../components/common/ScrollReveal';

export default function PrivacyPolicyPage() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="ws-animate-fade">
      {/* Black & #8E1523 Header */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-14 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Privacy Policy' }]} className="mb-7" />

          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-neutral-100">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-light" />
              <span>Your Data &amp; Privacy</span>
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-white">
              Privacy <span className="font-display text-brand-light font-bold">Policy</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              Clear details on how Web Solutions collects, uses, protects, and retains your
              information across our live coding cohorts, inquiry forms, certificate verification
              portal, and custom software services.
            </p>

            <div className="pt-1 inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 bg-black/45 border border-white/15 rounded-full px-3.5 py-1.5">
              <CalendarClock className="w-3.5 h-3.5 text-brand-light" />
              <span>Last updated: {policyData.lastUpdated}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Table of Contents */}
      <section className="bg-neutral-100 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Policy Document Body */}
            <div className="lg:col-span-8 space-y-6">
              {/* Intro Card */}
              <ScrollReveal>
                <div className="bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-6 sm:p-8 shadow-md shadow-black/[0.06] space-y-4">
                  {policyData.intro.map((para, i) => (
                    <p
                      key={`intro-${i}`}
                      className="text-sm sm:text-base text-neutral-700 leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </ScrollReveal>

              {/* Sections */}
              {policyData.sections.map((section, idx) => (
                <ScrollReveal key={section.id} delay={Math.min(idx * 40, 200)}>
                  <article
                    id={section.id}
                    className="scroll-mt-24 bg-white rounded-2xl border border-neutral-300/90 p-6 sm:p-8 shadow-md shadow-black/[0.06] space-y-4"
                  >
                    <div className="flex items-start gap-3">
                      <span className="shrink-0 mt-0.5 w-7 h-7 rounded-lg bg-brand-soft border border-brand-border text-brand-dark text-xs font-extrabold flex items-center justify-center">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-obsidian">
                        {section.title}
                      </h2>
                    </div>

                    {section.paragraphs?.map((para, pIdx) => (
                      <p
                        key={`${section.id}-p-${pIdx}`}
                        className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-2 pl-1">
                        {section.bullets.map((bullet, bIdx) => (
                          <li
                            key={`${section.id}-b-${bIdx}`}
                            className="flex items-start gap-2.5 text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                          >
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.subsections?.map((sub, sIdx) => (
                      <div key={`${section.id}-sub-${sIdx}`} className="pt-2 space-y-3">
                        <h3 className="text-base sm:text-lg font-bold text-obsidian border-l-2 border-brand pl-3">
                          {sub.heading}
                        </h3>

                        {sub.paragraphs?.map((para, spIdx) => (
                          <p
                            key={`${section.id}-sub-${sIdx}-p-${spIdx}`}
                            className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}

                        {sub.bullets && (
                          <ul className="space-y-2 pl-1">
                            {sub.bullets.map((bullet, sbIdx) => (
                              <li
                                key={`${section.id}-sub-${sIdx}-b-${sbIdx}`}
                                className="flex items-start gap-2.5 text-sm sm:text-[15px] text-neutral-700 leading-relaxed"
                              >
                                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-brand shrink-0" />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {sub.definitions && (
                          <dl className="grid sm:grid-cols-2 gap-3 pt-1">
                            {sub.definitions.map((def) => (
                              <div
                                key={def.term}
                                className="rounded-xl bg-neutral-50 border border-neutral-200/90 p-3.5"
                              >
                                <dt className="text-sm font-bold text-obsidian">{def.term}</dt>
                                <dd className="mt-1 text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
                                  {def.text}
                                </dd>
                              </div>
                            ))}
                          </dl>
                        )}
                      </div>
                    ))}

                    {section.contact && (
                      <div className="pt-2 grid sm:grid-cols-3 gap-3">
                        <a
                          href={`mailto:${section.contact.email}`}
                          className="rounded-xl bg-neutral-50 border border-neutral-300/80 hover:border-brand p-4 flex items-start gap-3 transition-colors group"
                        >
                          <span className="w-9 h-9 rounded-lg bg-brand-soft border border-brand-border text-brand flex items-center justify-center shrink-0">
                            <Mail className="w-4 h-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                              Email
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-obsidian group-hover:text-brand break-all transition-colors">
                              {section.contact.email}
                            </p>
                          </div>
                        </a>

                        <div className="rounded-xl bg-neutral-50 border border-neutral-300/80 p-4 flex items-start gap-3">
                          <span className="w-9 h-9 rounded-lg bg-brand-soft border border-brand-border text-brand flex items-center justify-center shrink-0">
                            <MapPin className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                              Location
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-obsidian">
                              {section.contact.location}
                            </p>
                          </div>
                        </div>

                        <div className="rounded-xl bg-neutral-50 border border-neutral-300/80 p-4 flex items-start gap-3">
                          <span className="w-9 h-9 rounded-lg bg-brand-soft border border-brand-border text-brand flex items-center justify-center shrink-0">
                            <Clock className="w-4 h-4" />
                          </span>
                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                              Support Hours
                            </p>
                            <p className="text-xs sm:text-sm font-semibold text-obsidian">
                              {section.contact.hours}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </article>
                </ScrollReveal>
              ))}
            </div>

            {/* Sticky Table of Contents Sidebar */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="bg-white rounded-2xl border border-neutral-300/90 p-6 shadow-md shadow-black/[0.06]">
                <div className="flex items-center gap-2 text-obsidian mb-4">
                  <ListChecks className="w-4 h-4 text-brand" />
                  <h2 className="text-sm font-extrabold uppercase tracking-wider">On this page</h2>
                </div>
                <nav aria-label="Privacy policy sections">
                  <ul className="space-y-1.5 text-sm">
                    {policyData.sections.map((section, idx) => (
                      <li key={`toc-${section.id}`}>
                        <a
                          href={`#${section.id}`}
                          onClick={(e) => scrollToSection(e, section.id)}
                          className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-neutral-700 hover:bg-brand-soft hover:text-brand-dark font-medium transition-colors"
                        >
                          <span className="text-[11px] font-bold text-neutral-400">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{section.title}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div className="bg-obsidian text-white rounded-2xl border border-white/10 p-6 shadow-lg space-y-3">
                <h3 className="text-lg font-extrabold">Questions about your data?</h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Reach out to our team in Nagpur for data access, corrections, or removal requests.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-xs font-bold transition-colors"
                >
                  <span>Contact Our Team</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
