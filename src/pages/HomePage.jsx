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
import ScrollReveal from '../components/common/ScrollReveal';
import { useAuth } from '../context/AuthContext';

const ICON_MAP = { Globe, Receipt, GraduationCap };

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
          <span
            className={`text-xs font-extrabold tracking-wider mt-1 shrink-0 transition-colors duration-150 ${
              isOpen ? 'text-brand-light' : 'text-brand'
            }`}
          >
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
  const heroTracks = coursesData.tracks.slice(0, 3);

  const leftFaqs = faqsData.slice(0, Math.ceil(faqsData.length / 2));
  const rightFaqs = faqsData.slice(Math.ceil(faqsData.length / 2));

  const toggleFaq = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="ws-animate-fade">
      {/* Black & #8E1523 Combined Hero Background */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-neutral-100">
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                <span>2027 Live Batches Open · Nagpur &amp; Online Worldwide</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
                Learn real engineering.{' '}
                <span className="font-display text-brand-light font-bold">
                  Ship production software.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed">
                Web Solutions pairs mentor-led live coding cohorts in C, C++, React, and Python
                with custom business websites and GST billing software built by practicing
                engineers.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/courses"
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-semibold shadow-lg shadow-black/30 transition-colors"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <button
                  type="button"
                  onClick={() => openModal({ type: 'demo', subject: 'Free Live Coding Demo' })}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-brand-light" />
                  <span>Book Free Demo</span>
                </button>
              </div>

              <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-xs sm:text-sm font-medium text-neutral-300">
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
                className="rounded-3xl bg-white text-obsidian border border-white/20 p-4 sm:p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between px-2 pt-1">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-brand">
                        Upcoming Cohorts
                      </p>
                      <h2 className="text-sm font-bold text-obsidian mt-0.5">
                        Featured Live Tracks
                      </h2>
                    </div>
                    <Link
                      to="/courses"
                      className="text-xs font-semibold text-brand hover:text-brand-dark inline-flex items-center gap-0.5"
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
                        className="group block rounded-2xl bg-brand-soft/60 border border-brand-border/80 hover:border-brand p-4 transition-all hover:shadow-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <span className="inline-block text-[11px] font-semibold text-secondary-dark bg-secondary-soft px-2 py-0.5 rounded-md">
                              {track.level}
                            </span>
                            <h3 className="mt-2 text-sm font-bold text-obsidian group-hover:text-brand transition-colors truncate">
                              {track.title}
                            </h3>
                            <div className="mt-1.5 flex items-center gap-3 text-xs text-neutral-500">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {track.duration}
                              </span>
                              <span>•</span>
                              <span className="font-semibold text-obsidian">{track.price}</span>
                            </div>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-white border border-brand-border group-hover:bg-brand group-hover:border-brand group-hover:text-white text-neutral-600 flex items-center justify-center shrink-0 transition-colors">
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <Link
                      to="/verify.html"
                      className="rounded-2xl bg-secondary-soft border border-secondary-border hover:border-obsidian p-3.5 flex items-center gap-2.5 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-xl bg-white text-obsidian flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <div className="leading-tight min-w-0">
                        <p className="text-xs font-bold text-obsidian">Verify Cert</p>
                        <p className="text-[11px] text-neutral-500 truncate">QR Registry</p>
                      </div>
                    </Link>

                    <Link
                      to={isAuthenticated ? '/portal' : '/login'}
                      className="rounded-2xl bg-obsidian hover:bg-brand text-white p-3.5 flex items-center justify-between transition-colors"
                    >
                      <div className="leading-tight min-w-0">
                        <p className="text-xs font-bold">
                          {isAuthenticated ? 'Client Portal' : 'Portal Login'}
                        </p>
                        <p className="text-[11px] text-neutral-300 truncate">Track progress</p>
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

      {/* Core Solutions — High-Contrast Light Surface */}
      <section className="bg-neutral-100 border-b border-neutral-200/90 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
              Core Solutions
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-obsidian">
              Three Pillars Built for{' '}
              <span className="font-display text-highlight">Growth &amp; Career Readiness</span>
            </h2>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-7">
            {solutionsData.coreSolutions.map((sol, idx) => {
              const Icon = ICON_MAP[sol.icon] || Globe;
              return (
                <ScrollReveal key={sol.id} delay={idx * 110} className="h-full">
                  <article className="group h-full bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-7 shadow-md shadow-black/[0.06] hover:shadow-xl hover:shadow-black/10 hover:border-brand hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-xl bg-obsidian group-hover:bg-brand text-white flex items-center justify-center shadow-sm transition-colors">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-extrabold tracking-widest text-neutral-400 group-hover:text-brand transition-colors">
                          0{idx + 1}
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold text-obsidian">{sol.title}</h3>
                      <p className="mt-2.5 text-sm text-neutral-700 leading-relaxed">{sol.desc}</p>

                      <ul className="mt-5 space-y-2.5 bg-neutral-50 rounded-xl p-3.5 border border-neutral-200">
                        {sol.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-xs font-semibold text-obsidian"
                          >
                            <CheckCircle2 className="w-4 h-4 text-brand shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-5 border-t border-neutral-200">
                      <Link
                        to={sol.targetPath}
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-obsidian hover:bg-brand text-white font-semibold text-sm shadow-xs transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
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
                Popular <span className="font-display text-highlight">Live Coding Tracks</span>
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
