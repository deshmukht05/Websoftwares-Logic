import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  Receipt,
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ShieldCheck,
  PlayCircle,
  Clock,
  Sparkles,
  Plus,
  X,
} from 'lucide-react';
import solutionsData from '../api/solutions.json';
import coursesData from '../api/courses.json';
import faqsData from '../api/faqs.json';
import CourseCard from '../components/common/CourseCard';
import TiltCard3D from '../components/common/TiltCard3D';
import heroStudioBg from '../assets/hero-studio-bg.jpg';
import homePillarWebsitesImg from '../assets/home-pillar-websites.jpg';
import homePillarBillingImg from '../assets/home-pillar-billing.jpg';
import homePillarTrainingImg from '../assets/home-pillar-training.jpg';
import ScrollReveal from '../components/common/ScrollReveal';
import { useAuth } from '../context/AuthContext';

const ICON_MAP = { Globe, Receipt, GraduationCap };
const PILLAR_MEDIA = {
  'sol-websites': { img: homePillarWebsitesImg, tag: 'Web & SEO' },
  'sol-billing': { img: homePillarBillingImg, tag: 'ERP & Billing' },
  'sol-training': { img: homePillarTrainingImg, tag: 'Live Cohorts' },
};

const HERO_TRUST_POINTS = [
  'Live interactive cohorts',
  'Real capstone builds',
  'QR-verified certificates',
];

function FaqAccordionItem({ item, isOpen, onToggle }) {
  return (
    <div
      className={`rounded-2xl border transition-colors duration-150 overflow-hidden ${
        isOpen
          ? 'bg-gradient-to-br from-[#2a0910] via-[#1a090d] to-[#110a0c] border-[#8E1523] shadow-lg shadow-[#8E1523]/20'
          : 'bg-[#121216] border-white/10 hover:border-white/25'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <span className="text-xs font-extrabold tracking-wider mt-1 shrink-0 text-white">
            {item.number}
          </span>
          <span className="text-sm sm:text-base font-bold text-white leading-snug">
            {item.question}
          </span>
        </div>

        <span
          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
            isOpen
              ? 'bg-brand text-white shadow-sm shadow-brand/40'
              : 'bg-transparent border border-white/20 text-neutral-300 hover:border-brand-light hover:text-white'
          }`}
        >
          {isOpen ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-150 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 sm:px-6 pb-5 pl-12 sm:pl-[3.65rem] space-y-2.5 text-sm text-neutral-300 leading-relaxed">
            {item.answers.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HomePage({ openModal }) {
  const { isAuthenticated } = useAuth();
  const [openFaqId, setOpenFaqId] = useState(null);
  const [activePillar, setActivePillar] = useState(0);
  const heroTracks = coursesData.tracks.slice(0, 3);
  const totalPillars = solutionsData.coreSolutions.length;

  const leftFaqs = faqsData.slice(0, Math.ceil(faqsData.length / 2));
  const rightFaqs = faqsData.slice(Math.ceil(faqsData.length / 2));

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="ws-animate-fade">
      {/* Hero Section with Balanced Twilight Studio Photography + Layered Scrim + Staggered Fade-In */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 overflow-hidden">
        {/* Realistic Twilight Studio Background Photo with Smooth Fade-In Reveal */}
        <img
          src={heroStudioBg}
          alt=""
          aria-hidden="true"
          className="ws-hero-bg-reveal absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none"
        />

        {/* Directional Contrast Scrim: keeps text & glass form ultra-clear while letting studio depth breathe */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, rgba(14, 5, 28, 0.84) 0%, rgba(18, 6, 36, 0.54) 50%, rgba(22, 6, 30, 0.62) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(12, 4, 24, 0.45) 0%, rgba(18, 6, 36, 0.14) 50%, rgba(12, 4, 24, 0.65) 100%)',
          }}
        />

        {/* Subtle Brand Color Grade Orbs (Purple Left / Crimson Right) */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -left-24 w-[460px] h-[460px] rounded-full blur-3xl pointer-events-none opacity-35"
          style={{
            background: 'radial-gradient(circle, rgba(168, 68, 255, 0.55) 0%, transparent 70%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-0 w-[520px] h-[520px] rounded-full blur-3xl pointer-events-none opacity-30"
          style={{
            background: 'radial-gradient(circle, rgba(142, 21, 35, 0.62) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                style={{ '--delay': '60ms' }}
                className="ws-hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-obsidian/55 backdrop-blur-md border border-white/20 text-xs font-semibold text-neutral-100 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                <span>2027 Live Batches Open · Nagpur &amp; Online Worldwide</span>
              </div>

              <h1
                style={{ '--delay': '150ms' }}
                className="ws-hero-stagger text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.06] text-white drop-shadow-[0_2px_18px_rgba(8,2,18,0.45)]"
              >
                Learn real engineering.{' '}
                <span className="font-display text-brand-light font-bold">
                  Ship production software.
                </span>
              </h1>

              <p
                style={{ '--delay': '240ms' }}
                className="ws-hero-stagger text-base sm:text-lg text-neutral-200 max-w-xl leading-relaxed"
              >
                Web Solutions pairs mentor-led live coding cohorts in C, C++, React, and Python
                with custom business websites and GST billing software built by practicing
                engineers.
              </p>

              <div
                style={{ '--delay': '330ms' }}
                className="ws-hero-stagger flex flex-wrap items-center gap-3 pt-1"
              >
                <Link
                  to="/courses"
                  className="ws-btn-press group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#6D12A3] hover:bg-brand-dark text-white text-sm font-semibold"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <button
                  type="button"
                  onClick={() => openModal({ type: 'demo', subject: 'Free Live Coding Demo' })}
                  className="ws-btn-sweep inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-obsidian/45 backdrop-blur-md text-white border border-white/25 text-sm font-semibold cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-brand-light" />
                  <span>Book Free Demo</span>
                </button>
              </div>

              <ul
                style={{ '--delay': '420ms' }}
                className="ws-hero-stagger flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-medium text-neutral-200"
              >
                {HERO_TRUST_POINTS.map((point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-brand-light shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <TiltCard3D
                maxTilt={10}
                popIn
                className="ws-glass-card rounded-3xl text-white p-4 sm:p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-2 pt-1">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand-light">
                        Upcoming Cohorts
                      </p>
                      <h2 className="text-sm font-bold text-white mt-0.5">
                        Featured Live Tracks
                      </h2>
                    </div>
                    <Link
                      to="/courses"
                      className="text-xs font-semibold text-brand-light hover:text-white inline-flex items-center gap-0.5 transition-colors"
                    >
                      <span>See all</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="space-y-2.5">
                    {heroTracks.map((track) => (
                      <Link
                        key={track.id}
                        to={`/courses/${track.slug}`}
                        className="group block rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 hover:border-white/50 p-4 transition-all hover:shadow-lg hover:shadow-black/30"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="inline-block text-[11px] font-semibold text-white bg-white/15 border border-white/15 px-2.5 py-0.5 rounded-md">
                              {track.level}
                            </span>
                            <h3 className="mt-2 text-sm font-bold text-white group-hover:underline underline-offset-4 decoration-white/70 transition-all truncate">
                              {track.title}
                            </h3>
                            <div className="mt-1.5 flex items-center gap-3 text-xs text-neutral-300">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-brand-light" />
                                {track.duration}
                              </span>
                              <span>•</span>
                              <span className="font-semibold text-white">{track.price}</span>
                            </div>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-white/12 border border-white/20 group-hover:bg-brand group-hover:border-brand text-white flex items-center justify-center shrink-0 transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <Link
                      to="/verify.html"
                      className="ws-btn-sweep rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-3.5 flex items-center gap-2.5 text-white"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white/15 text-white flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div className="leading-tight min-w-0">
                        <p className="text-xs font-bold text-white">Verify Cert</p>
                        <p className="text-[11px] text-neutral-300 truncate">QR Registry</p>
                      </div>
                    </Link>

                    <Link
                      to={isAuthenticated ? '/portal' : '/login'}
                      className="ws-btn-press rounded-2xl bg-[#6D12A3] hover:bg-brand-dark border border-white/20 text-white p-3.5 flex items-center justify-between"
                    >
                      <div className="leading-tight min-w-0">
                        <p className="text-xs font-bold">
                          {isAuthenticated ? 'Client Portal' : 'Portal Login'}
                        </p>
                        <p className="text-[11px] text-neutral-200 truncate">Track progress</p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-brand-light shrink-0" />
                    </Link>
                  </div>
                </div>
              </TiltCard3D>
            </div>
          </div>
        </div>
      </section>

      {/* Core Solutions — 3D Stacked Perspective Photo Deck + Synchronized Interactive Index */}
      <section className="ws-subtle-texture py-18 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block px-3.5 py-1 rounded-full bg-brand-soft ring-1 ring-brand-border/80 text-xs font-bold uppercase tracking-wider text-brand-dark">
              Core Solutions
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-obsidian">
              Three Pillars Built for{' '}
              <span className="font-display text-brand">Growth &amp; Career Readiness</span>
            </h2>
          </ScrollReveal>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Smooth Interactive Pillar Index */}
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-3.5">
              {solutionsData.coreSolutions.map((sol, idx) => {
                const Icon = ICON_MAP[sol.icon] || Globe;
                const media = PILLAR_MEDIA[sol.id] || {
                  img: homePillarWebsitesImg,
                  tag: 'Studio Pillar',
                };
                const isActive = idx === activePillar;
                const stepNum = String(idx + 1).padStart(2, '0');

                return (
                  <div
                    key={sol.id}
                    onMouseEnter={() => setActivePillar(idx)}
                    onClick={() => setActivePillar(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActivePillar(idx);
                      }
                    }}
                    className={`relative rounded-3xl p-5 sm:p-6 cursor-pointer transition-all duration-300 ease-out ${
                      isActive
                        ? 'bg-white ring-1 ring-obsidian/12 shadow-[0_14px_34px_-12px_rgba(18,6,36,0.16)]'
                        : 'bg-white/60 hover:bg-white/90 ring-1 ring-obsidian/8'
                    }`}
                  >
                    {/* Smooth Left Active Indicator Pill */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-6 bottom-6 w-1 rounded-r-full bg-brand transition-all duration-300 ease-out ${
                        isActive ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-50'
                      }`}
                    />

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div
                          className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                            isActive
                              ? 'bg-obsidian text-white shadow-sm'
                              : 'bg-[#f4effa] text-obsidian ring-1 ring-obsidian/10'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </div>

                        <div className="min-w-0">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark block">
                            {stepNum} · {media.tag}
                          </span>
                          <h3 className="text-lg sm:text-xl font-extrabold tracking-tight text-obsidian truncate">
                            {sol.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                          isActive
                            ? 'bg-brand-soft text-brand rotate-0'
                            : 'bg-transparent text-obsidian/40 -rotate-45'
                        }`}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>

                    {/* Pure CSS Smooth Grid-Row Expansion (zero jump) */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="pt-4">
                          <p className="text-sm text-neutral-700 leading-relaxed">{sol.desc}</p>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {sol.highlights.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#f8f5fc] text-obsidian/85 ring-1 ring-obsidian/10"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                                <span>{item}</span>
                              </span>
                            ))}
                          </div>

                          <div className="mt-5">
                            <Link
                              to={sol.targetPath}
                              onClick={(e) => e.stopPropagation()}
                              className="ws-btn-press inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian hover:bg-brand text-white text-xs font-bold"
                            >
                              <span>Explore {sol.title}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column: GPU-Smooth 3D Stacked Perspective Photo Deck */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="relative h-[320px] sm:h-[420px] lg:h-[470px] w-full pr-6 sm:pr-12 pb-6 sm:pb-8">
                {solutionsData.coreSolutions.map((sol, idx) => {
                  const Icon = ICON_MAP[sol.icon] || Globe;
                  const media = PILLAR_MEDIA[sol.id] || {
                    img: homePillarWebsitesImg,
                    tag: 'Studio Pillar',
                  };
                  const offset = (idx - activePillar + totalPillars) % totalPillars;
                  const stepNum = String(idx + 1).padStart(2, '0');

                  // Pure GPU transform & opacity states for butter-smooth 60fps shuffling
                  const deckTransform =
                    offset === 0
                      ? 'translate3d(0px, 0px, 0px) scale(1) rotate(0deg)'
                      : offset === 1
                        ? 'translate3d(26px, 16px, 0px) scale(0.94) rotate(2deg)'
                        : 'translate3d(48px, 30px, 0px) scale(0.88) rotate(3.8deg)';

                  const deckZ = offset === 0 ? 30 : offset === 1 ? 20 : 10;
                  const deckOpacity = offset === 0 ? 1 : offset === 1 ? 0.72 : 0.42;

                  return (
                    <div
                      key={`deck-${sol.id}`}
                      onClick={() => setActivePillar(idx)}
                      style={{
                        transform: deckTransform,
                        zIndex: deckZ,
                        opacity: deckOpacity,
                      }}
                      className={`absolute inset-0 mr-6 sm:mr-12 mb-6 sm:mb-8 rounded-[30px] bg-white p-2.5 sm:p-3 ring-1 ring-obsidian/12 shadow-[0_22px_50px_-16px_rgba(18,6,36,0.28)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                        offset !== 0 ? 'cursor-pointer hover:opacity-90' : ''
                      }`}
                    >
                      <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-neutral-200">
                        <img
                          src={media.img}
                          alt={sol.title}
                          loading="lazy"
                          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                            offset === 0 ? 'scale-100' : 'scale-105'
                          }`}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/70 via-obsidian/10 to-obsidian/15"
                        />

                        {/* Top Floating Pillar Tag */}
                        <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-obsidian shadow-md ring-1 ring-obsidian/10">
                          <span className="w-6 h-6 rounded-full bg-obsidian text-white flex items-center justify-center">
                            <Icon className="w-3.5 h-3.5" />
                          </span>
                          <span className="text-[11px] font-extrabold uppercase tracking-wider">
                            {stepNum} · {media.tag}
                          </span>
                        </div>

                        {/* Bottom Minimal Caption Bar on Active Card */}
                        <div
                          className={`absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl bg-obsidian/75 backdrop-blur-md border border-white/15 px-4 py-3 text-white transition-opacity duration-300 ${
                            offset === 0 ? 'opacity-100' : 'opacity-0'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-extrabold truncate">
                              {sol.title}
                            </p>
                            <p className="text-[11px] text-neutral-300 truncate">
                              {sol.highlights.join(' · ')}
                            </p>
                          </div>
                          <Link
                            to={sol.targetPath}
                            onClick={(e) => e.stopPropagation()}
                            aria-label={`Explore ${sol.title}`}
                            className="w-9 h-9 rounded-full bg-white text-obsidian hover:bg-brand hover:text-white flex items-center justify-center shrink-0 transition-colors"
                          >
                            <ArrowUpRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Live Coding Tracks */}
      <section className="bg-white border-b border-neutral-200 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
                Career Accelerators
              </span>
              <h2 className="mt-2.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-obsidian">
                Popular <span className="font-display text-brand">Live Coding Tracks</span>
              </h2>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-brand hover:text-brand-dark"
            >
              <span>Compare All Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-7">
            {coursesData.tracks.slice(0, 3).map((course, idx) => (
              <ScrollReveal key={course.id} delay={idx * 110} className="h-full flex">
                <CourseCard
                  course={course}
                  onBookDemo={(title) => openModal({ type: 'demo', subject: title })}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section — Fast Toggle & Closed by Default */}
      <section className="relative ws-hero-bg text-white border-t border-white/10 py-18 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-brand-light">
              Frequently Asked Questions
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Got Questions?{' '}
              <span className="font-display text-brand-light font-bold">We Have Answers</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300">
              Everything you need to know about our live cohorts, fees, certificates, and custom
              software services.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-4 items-start">
            <div className="space-y-4">
              {leftFaqs.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 70}>
                  <FaqAccordionItem
                    item={item}
                    isOpen={openFaqId === item.id}
                    onToggle={() => toggleFaq(item.id)}
                  />
                </ScrollReveal>
              ))}
            </div>

            <div className="space-y-4">
              {rightFaqs.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 70 + 80}>
                  <FaqAccordionItem
                    item={item}
                    isOpen={openFaqId === item.id}
                    onToggle={() => toggleFaq(item.id)}
                  />
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
