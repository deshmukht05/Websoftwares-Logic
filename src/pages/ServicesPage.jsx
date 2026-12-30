import React from 'react';
import { Globe, Receipt, Cpu, CheckCircle2, ArrowRight, Download } from 'lucide-react';
import servicesData from '../api/services.json';
import solutionsData from '../api/solutions.json';
import Breadcrumb from '../components/common/Breadcrumb';
import ScrollReveal from '../components/common/ScrollReveal';

const ICON_MAP = { Globe, Receipt, Cpu };

export default function ServicesPage({ openModal }) {
  return (
    <div className="ws-animate-fade">
      {/* Black & #8E1523 Combined Header Background */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-16 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Services' }]} className="mb-8" />

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-light">
                Software &amp; Digital Engineering
              </span>
              <h1 className="mt-2.5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white">
                Custom Software &amp;{' '}
                <span className="font-display text-brand-light font-bold">High-Conversion</span>{' '}
                Business Websites
              </h1>
              <p className="mt-4 text-neutral-300 text-base max-w-2xl leading-relaxed">
                From SEO-engineered company websites to custom GST billing suites and dedicated QA,
                we ship reliable software tailored to your business workflow.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-black/50 backdrop-blur-md text-white border border-white/15 p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between text-xs text-neutral-300">
                  <span>Transparent milestone pricing</span>
                  <span className="text-brand-light font-semibold">PDF Guide</span>
                </div>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'brochure', brochureKind: 'services' })}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Services Brochure</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid — High-Contrast Light Surface */}
      <section className="bg-neutral-100 border-b border-neutral-200/90 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-7">
            {servicesData.map((svc, idx) => {
              const Icon = ICON_MAP[svc.icon] || Globe;
              return (
                <ScrollReveal key={svc.id} delay={idx * 110} className="h-full">
                  <article className="group h-full bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-7 shadow-md shadow-black/[0.06] hover:shadow-xl hover:shadow-black/10 hover:border-brand hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <div className="w-12 h-12 rounded-xl bg-obsidian group-hover:bg-brand text-white flex items-center justify-center shadow-sm transition-colors">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold text-brand-dark bg-brand-soft border border-brand-border px-3 py-1 rounded-full">
                          {svc.priceNote}
                        </span>
                      </div>
                      <h2 className="text-xl font-extrabold text-obsidian">{svc.title}</h2>
                      <p className="mt-2.5 text-sm text-neutral-700 leading-relaxed">{svc.desc}</p>
                      <ul className="mt-5 space-y-2.5 bg-neutral-50 rounded-xl p-4 border border-neutral-200">
                        {svc.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs font-medium text-obsidian"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-neutral-200">
                      <button
                        type="button"
                        onClick={() => openModal({ type: 'quote', subject: svc.title })}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-obsidian hover:bg-brand text-white font-semibold text-sm shadow-xs transition-colors cursor-pointer"
                      >
                        <span>Request Free Quote</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Process — High-Contrast Cards */}
      <section className="bg-white py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
              Transparent Delivery
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-obsidian">
              How We Work — <span className="font-display text-highlight">4-Step Process</span>
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {solutionsData.processSteps.map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 90} className="h-full">
                <div className="group relative h-full p-6 rounded-2xl bg-neutral-50 border border-neutral-300/90 border-t-4 border-t-brand shadow-md shadow-black/[0.06] hover:bg-white hover:shadow-xl hover:border-brand hover:-translate-y-1 transition-all duration-300">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-obsidian group-hover:bg-brand text-white font-extrabold text-sm shadow-sm mb-4 transition-colors">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-extrabold text-obsidian">{item.title}</h3>
                  <p className="mt-2 text-sm text-neutral-700 leading-relaxed">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
