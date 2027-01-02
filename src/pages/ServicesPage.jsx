import React, { useState, useEffect, useRef } from 'react';
import { Globe, Receipt, Cpu, CheckCircle2, ArrowRight, Download } from 'lucide-react';
import servicesData from '../api/services.json';
import solutionsData from '../api/solutions.json';
import Breadcrumb from '../components/common/Breadcrumb';
import HeroBackdrop from '../components/common/HeroBackdrop';
import ScrollReveal from '../components/common/ScrollReveal';
import heroServicesBg from '../assets/hero-services-bg.jpg';
import websitesPhoto from '../assets/pillar-websites.jpg';
import billingPhoto from '../assets/pillar-billing.jpg';
import webappsPhoto from '../assets/service-webapps.jpg';

const ICON_MAP = { Globe, Receipt, Cpu };
const SERVICE_IMAGES = {
  'svc-business-websites': websitesPhoto,
  'svc-custom-billing': billingPhoto,
  'svc-webapps-qa': webappsPhoto,
};

export default function ServicesPage({ openModal }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef(null);
  const totalSlides = servicesData.length;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    if (isHovered || totalSlides <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 6500);
    return () => clearInterval(timer);
  }, [isHovered, totalSlides]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 48) goPrev();
    if (deltaX < -48) goNext();
    touchStartX.current = null;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') goPrev();
    if (e.key === 'ArrowRight') goNext();
  };

  return (
    <div className="ws-animate-fade">
      {/* Twilight Studio Hero Header with Balanced Scrim & Staggered Fade-In */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-16 overflow-hidden">
        <HeroBackdrop image={heroServicesBg} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Services' }]} className="mb-8" />

          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span
                style={{ '--delay': '60ms' }}
                className="ws-hero-stagger inline-block text-xs font-bold uppercase tracking-widest text-brand-light"
              >
                Software &amp; Digital Engineering
              </span>
              <h1
                style={{ '--delay': '150ms' }}
                className="ws-hero-stagger mt-2.5 text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-white drop-shadow-[0_2px_16px_rgba(8,2,18,0.45)]"
              >
                Custom Software &amp;{' '}
                <span className="font-display text-brand-light font-bold">High-Conversion</span>{' '}
                Business Websites
              </h1>
              <p
                style={{ '--delay': '240ms' }}
                className="ws-hero-stagger mt-4 text-neutral-200 text-base max-w-2xl leading-relaxed"
              >
                From SEO-engineered company websites to custom GST billing suites and dedicated QA,
                we ship reliable software tailored to your business workflow.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div
                style={{ '--delay': '260ms' }}
                className="ws-hero-stagger ws-glass-card rounded-2xl text-white p-5 space-y-4"
              >
                <div className="flex items-center justify-between text-xs text-neutral-200">
                  <span>Transparent milestone pricing</span>
                  <span className="text-brand-light font-semibold">PDF Guide</span>
                </div>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'brochure', brochureKind: 'services' })}
                  className="ws-btn-press w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-sm cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Services Brochure</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Interactive Carousel Showcase */}
      <section className="bg-[#f1ecf7] border-b border-secondary-border/80 py-16 sm:py-20">
        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
          aria-label="Our Software and Web Services"
        >
          {/* Top Bar: Left Service Pill Selector Only */}
          <div className="flex flex-wrap items-center gap-2 mb-6">
            {servicesData.map((svc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`tab-${svc.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-obsidian text-white shadow-md shadow-obsidian/20'
                      : 'bg-white text-obsidian/75 ring-1 ring-obsidian/10 hover:text-obsidian hover:ring-brand/40'
                  }`}
                >
                  <span
                    className={`text-[11px] font-extrabold ${
                      isActive ? 'text-brand-light' : 'text-brand'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{svc.title}</span>
                </button>
              );
            })}
          </div>

          {/* Sliding Carousel Viewport */}
          <div
            className="overflow-hidden -mx-2 px-2 py-2"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {servicesData.map((svc, idx) => {
                const Icon = ICON_MAP[svc.icon] || Globe;
                const photo = SERVICE_IMAGES[svc.id] || websitesPhoto;
                const stepNum = String(idx + 1).padStart(2, '0');

                return (
                  <div
                    key={svc.id}
                    className="w-full shrink-0 px-1"
                    aria-hidden={idx !== activeIndex}
                  >
                    <article className="group rounded-[28px] bg-white p-3.5 sm:p-4 ring-1 ring-obsidian/10 shadow-[0_1px_2px_rgba(18,6,36,0.06),0_16px_38px_-14px_rgba(18,6,36,0.16)]">
                      <div className="grid lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
                        {/* Framed Realistic Workspace Photo */}
                        <div className="lg:col-span-5 relative overflow-hidden rounded-[22px] bg-neutral-200 min-h-[240px] sm:min-h-[310px]">
                          <img
                            src={photo}
                            alt={svc.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-obsidian/15"
                          />

                          {/* Floating Glass Badge: Service Number + Icon */}
                          <div className="absolute top-4 left-4 inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-obsidian shadow-md ring-1 ring-obsidian/10">
                            <span className="w-6 h-6 rounded-full bg-obsidian text-white flex items-center justify-center">
                              <Icon className="w-3.5 h-3.5" />
                            </span>
                            <span className="text-[11px] font-bold uppercase tracking-wider">
                              Service {stepNum}
                            </span>
                          </div>

                          {/* Bottom Floating Price Pill on Photo */}
                          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
                            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-obsidian/85 backdrop-blur-md text-white text-xs font-bold ring-1 ring-white/20 shadow-lg">
                              {svc.priceNote}
                            </span>
                          </div>
                        </div>

                        {/* Structured Editorial Spec Body */}
                        <div className="lg:col-span-7 px-3 sm:px-4 py-3 sm:py-4 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-dark">
                                  {stepNum} · Studio Capability
                                </span>
                                <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-obsidian">
                                  {svc.title}
                                </h2>
                              </div>
                              <span
                                aria-hidden="true"
                                className="hidden sm:block font-display text-4xl leading-none text-obsidian/12 select-none"
                              >
                                {stepNum}
                              </span>
                            </div>

                            <p className="mt-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed max-w-2xl">
                              {svc.desc}
                            </p>

                            {/* Deliverables inside Soft Recessed 2-Column Tray */}
                            <div className="mt-6 rounded-2xl bg-[#f8f5fc] p-4 sm:p-5 ring-1 ring-obsidian/8">
                              <p className="text-[11px] font-bold uppercase tracking-wider text-obsidian/65 mb-3">
                                What&apos;s Included
                              </p>
                              <ul className="grid sm:grid-cols-2 gap-x-5 gap-y-2.5">
                                {svc.deliverables.map((item) => (
                                  <li
                                    key={item}
                                    className="flex items-start gap-2.5 text-xs sm:text-[13px] font-medium text-obsidian leading-snug"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          {/* Bottom Action Bar */}
                          <div className="mt-6 pt-5 border-t border-obsidian/10 flex flex-wrap items-center justify-between gap-4">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                                Engagement Model
                              </p>
                              <p className="text-sm font-extrabold text-obsidian">{svc.priceNote}</p>
                            </div>

                            <button
                              type="button"
                              onClick={() => openModal({ type: 'quote', subject: svc.title })}
                              className="ws-btn-press inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-obsidian hover:bg-brand text-white font-semibold text-sm cursor-pointer"
                            >
                              <span>Request Free Quote</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Pagination Indicator Dots */}
          <div className="mt-6 flex items-center justify-center gap-2">
            {servicesData.map((svc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={`dot-${svc.id}`}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View ${svc.title}`}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-10 bg-brand'
                      : 'w-2.5 bg-obsidian/20 hover:bg-obsidian/40'
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Process — Studio Credential Pass 2×2 Grid */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-brand-soft ring-1 ring-brand-border/80 text-xs font-bold uppercase tracking-wider text-brand-dark">
                Transparent Delivery
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-obsidian">
                How We Work — <span className="font-display text-brand">4-Step Process</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2 rounded-full bg-[#f7f4fb] ring-1 ring-obsidian/10 text-xs font-semibold text-obsidian/80">
              <span className="w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
              <span>{solutionsData.processSteps.length} Delivery Phases · Milestone Driven</span>
            </div>
          </ScrollReveal>

          {/* Outer Recessed Architectural Tray for Razor-Sharp Card Definition */}
          <div className="rounded-[30px] bg-[#f6f2fb] p-3.5 sm:p-5 ring-1 ring-obsidian/8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {solutionsData.processSteps.map((item, idx) => (
                <ScrollReveal key={item.step} delay={idx * 85} variant="scale" className="h-full">
                  <article className="h-full rounded-[22px] bg-white ring-1 ring-obsidian/10 shadow-[0_1px_2px_rgba(18,6,36,0.05),0_10px_28px_-12px_rgba(18,6,36,0.14)] hover:-translate-y-1.5 transition-transform duration-300 ease-out flex flex-col overflow-hidden">
                    {/* Top Ticket-Pass Header Strip */}
                    <div className="flex items-center justify-between px-6 py-4 bg-[#faf8fc] border-b border-dashed border-obsidian/15">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-obsidian text-white font-extrabold text-xs flex items-center justify-center shadow-sm">
                          {item.step}
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark leading-none">
                            STEP {item.step}
                          </p>
                          <p className="mt-1 text-[11px] font-medium text-neutral-500 leading-none">
                            Web Solutions Studio
                          </p>
                        </div>
                      </div>

                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white text-obsidian/70 ring-1 ring-obsidian/10">
                        Phase {item.step}
                      </span>
                    </div>

                    {/* Card Main Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight text-obsidian">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-sm text-neutral-700 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
