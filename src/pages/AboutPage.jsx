import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Users,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Sparkles,
  Layers,
  GraduationCap,
  CheckCircle2,
  LayoutTemplate,
} from 'lucide-react';
import aboutData from '../api/about.json';
import Breadcrumb from '../components/common/Breadcrumb';
import HeroBackdrop from '../components/common/HeroBackdrop';
import ScrollReveal from '../components/common/ScrollReveal';
import heroAboutBg from '../assets/hero-about-bg.jpg';
import aboutMissionImg from '../assets/about-mission.jpg';
import aboutStudioImg from '../assets/about-studio.jpg';

const VALUE_ICONS = { Code2, Users, ShieldCheck, Rocket };
const ROLE_ICONS = {
  'role-arch': Layers,
  'role-train': GraduationCap,
  'role-qa': CheckCircle2,
  'role-ui': LayoutTemplate,
};
const STORY_IMAGES = {
  mission: aboutMissionImg,
  studio: aboutStudioImg,
};

function parseFocusTags(focus = '') {
  return focus
    .split(/\s*(?:,|&)\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function AboutPage({ openModal }) {
  return (
    <div className="ws-animate-fade">
      {/* Twilight Studio Hero Header with Balanced Scrim & Staggered Fade-In */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-16 overflow-hidden">
        <HeroBackdrop image={heroAboutBg} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'About' }]} className="mb-8" />

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span
                style={{ '--delay': '60ms' }}
                className="ws-hero-stagger inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian/55 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-wider text-neutral-100"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                <span>About Web Solutions · Nagpur, India</span>
              </span>

              <h1
                style={{ '--delay': '150ms' }}
                className="ws-hero-stagger text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-white drop-shadow-[0_2px_16px_rgba(8,2,18,0.45)]"
              >
                Practicing Engineers{' '}
                <span className="font-display text-brand-light font-bold">
                  Building &amp; Mentoring
                </span>
              </h1>

              <p
                style={{ '--delay': '240ms' }}
                className="ws-hero-stagger text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl"
              >
                We are an EdTech and software engineering studio dedicated to helping learners build
                real-world coding confidence while delivering reliable web and billing software for
                businesses.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {aboutData.stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  style={{ '--delay': `${180 + idx * 80}ms` }}
                  className="ws-hero-stagger ws-glass-card rounded-2xl p-5"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-light">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-neutral-200">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Mission */}
      <section className="bg-neutral-100 border-b border-neutral-200/90 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {aboutData.story.map((item, idx) => {
              const photo = STORY_IMAGES[item.id] || aboutMissionImg;
              return (
                <ScrollReveal key={item.id} delay={idx * 110} className="h-full">
                  <article className="group h-full bg-white rounded-[26px] border border-neutral-300/90 overflow-hidden shadow-lg shadow-black/[0.07] hover:shadow-2xl hover:border-brand hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                    {/* Realistic Editorial Photo Header */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-200">
                      <img
                        src={photo}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15"
                      />
                      <span className="absolute top-4 left-4 inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-obsidian text-[11px] font-bold uppercase tracking-wider shadow-md">
                        {item.badge}
                      </span>
                    </div>

                    {/* Clean Structured Card Body */}
                    <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                      <div>
                        <h2 className="text-2xl font-extrabold tracking-tight text-obsidian group-hover:text-brand transition-colors">
                          {item.title}
                        </h2>
                        <p className="mt-3 text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                          {item.body}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between text-xs font-semibold text-neutral-500">
                        <span>Web Solutions · Nagpur</span>
                        <Link
                          to={item.id === 'mission' ? '/courses' : '/services'}
                          className="inline-flex items-center gap-1 text-brand hover:text-brand-dark font-bold transition-colors"
                        >
                          <span>{item.id === 'mission' ? 'Explore Cohorts' : 'Explore Services'}</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Values — Editorial Sticky Split with Recessed Tray & Layered Depth */}
      <section className="bg-[#f1ecf7] border-b border-secondary-border/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left Heading & Numbered Pillar Index */}
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <ScrollReveal>
                <span className="inline-block px-3.5 py-1 rounded-full bg-white text-brand-dark text-xs font-bold uppercase tracking-wider shadow-sm shadow-obsidian/5 ring-1 ring-brand-border/80">
                  How We Think
                </span>
                <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.12] text-obsidian">
                  Principles Behind{' '}
                  <span className="font-display text-brand">Every Cohort &amp; Build</span>
                </h2>
                <p className="mt-4 text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                  Four non-negotiable standards that guide every live coding batch, code review, and
                  production software release from our Nagpur desk.
                </p>

                {/* Minimal Editorial Index */}
                <div className="mt-8 hidden lg:block space-y-2.5 pt-6 border-t border-obsidian/10">
                  {aboutData.values.map((val, idx) => (
                    <div
                      key={`idx-${val.id}`}
                      className="flex items-center gap-3 text-xs font-semibold text-obsidian/70"
                    >
                      <span className="font-display text-sm text-brand w-6">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{val.title}</span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column — Crisp Elevated White Cards with Hairline Depth */}
            <div className="lg:col-span-8 space-y-5">
              {aboutData.values.map((val, idx) => {
                const Icon = VALUE_ICONS[val.icon] || Code2;
                const stepNum = String(idx + 1).padStart(2, '0');

                return (
                  <ScrollReveal key={val.id} delay={idx * 85} variant="up">
                    <article className="relative rounded-3xl bg-white p-6 sm:p-7 ring-1 ring-obsidian/10 shadow-[0_1px_2px_rgba(18,6,36,0.06),0_12px_30px_-10px_rgba(18,6,36,0.14)] hover:-translate-y-1.5 transition-transform duration-300 ease-out">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-7">
                        {/* Left Rail: Step Number + Icon inside soft recessed well */}
                        <div className="flex sm:flex-col items-center justify-between sm:justify-start gap-3 sm:min-w-[68px] sm:pr-6 sm:border-r sm:border-obsidian/10">
                          <span
                            aria-hidden="true"
                            className="font-display text-3xl sm:text-4xl leading-none text-brand/85 select-none"
                          >
                            {stepNum}
                          </span>
                          <div className="w-11 h-11 rounded-2xl bg-[#f4effa] text-obsidian ring-1 ring-obsidian/10 flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>

                        {/* Right Content Column */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-obsidian">
                              {val.title}
                            </h3>
                            {val.tag && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#f6f1fc] text-brand-dark ring-1 ring-brand-border/80">
                                {val.tag}
                              </span>
                            )}
                          </div>

                          <p className="mt-2.5 text-sm sm:text-[15px] text-neutral-700 leading-relaxed max-w-2xl">
                            {val.desc}
                          </p>

                          {val.highlights && val.highlights.length > 0 && (
                            <div className="mt-5 flex flex-wrap gap-2">
                              {val.highlights.map((chip) => (
                                <span
                                  key={chip}
                                  className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-semibold bg-[#f8f5fc] text-obsidian/85 ring-1 ring-obsidian/10"
                                >
                                  {chip}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Team & Mentorship Roles — Studio Credential Pass 2×2 Grid */}
      <section className="bg-white border-b border-neutral-200/90 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-brand-soft ring-1 ring-brand-border/80 text-xs font-bold uppercase tracking-wider text-brand-dark">
                Our Studio Desk
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-obsidian">
                Engineering &amp;{' '}
                <span className="font-display text-brand">Mentorship Leadership</span>
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2 rounded-full bg-[#f7f4fb] ring-1 ring-obsidian/10 text-xs font-semibold text-obsidian/80">
              <span className="w-2 h-2 rounded-full bg-brand" aria-hidden="true" />
              <span>{aboutData.teamRoles.length} Core Leadership Desks · Nagpur</span>
            </div>
          </ScrollReveal>

          {/* Outer Recessed Architectural Tray for Razor-Sharp Card Definition */}
          <div className="rounded-[30px] bg-[#f6f2fb] p-3.5 sm:p-5 ring-1 ring-obsidian/8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {aboutData.teamRoles.map((member, idx) => {
                const RoleIcon = ROLE_ICONS[member.id] || Layers;
                const deskCode = `DESK ${String(idx + 1).padStart(2, '0')}`;
                const focusTags = parseFocusTags(member.focus);

                return (
                  <ScrollReveal key={member.id} delay={idx * 85} variant="scale" className="h-full">
                    <article className="h-full rounded-[22px] bg-white ring-1 ring-obsidian/10 shadow-[0_1px_2px_rgba(18,6,36,0.05),0_10px_28px_-12px_rgba(18,6,36,0.14)] hover:-translate-y-1.5 transition-transform duration-300 ease-out flex flex-col overflow-hidden">
                      {/* Top Ticket-Pass Header Strip */}
                      <div className="flex items-center justify-between px-6 py-4 bg-[#faf8fc] border-b border-dashed border-obsidian/15">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-obsidian text-white flex items-center justify-center shadow-sm">
                            <RoleIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-brand-dark leading-none">
                              {deskCode}
                            </p>
                            <p className="mt-1 text-[11px] font-medium text-neutral-500 leading-none">
                              Web Solutions Studio
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white text-obsidian/70 ring-1 ring-obsidian/10">
                          Lead Role
                        </span>
                      </div>

                      {/* Card Main Body */}
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-xl font-extrabold tracking-tight text-obsidian">
                            {member.role}
                          </h3>
                          <p className="mt-2.5 text-sm text-neutral-700 leading-relaxed">
                            {member.bio}
                          </p>
                        </div>

                        {/* Focus Area Tags parsed directly from member.focus */}
                        <div className="mt-6 pt-4 border-t border-obsidian/8 flex flex-wrap gap-2">
                          {focusTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#f8f5fc] text-brand-dark ring-1 ring-brand-border/70"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </article>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="ws-hero-bg text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Ready to Learn or{' '}
              <span className="font-display text-brand-light font-bold">Build With Us?</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 max-w-xl mx-auto">
              Explore our upcoming live coding cohorts or talk to our Nagpur engineering desk about
              your next software project.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/courses"
                className="ws-btn-press inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-semibold shadow-lg shadow-black/30"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openModal({ type: 'quote', subject: 'General Studio Inquiry' })}
                className="ws-btn-sweep inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white border border-white/20 text-sm font-semibold cursor-pointer"
              >
                <span>Request Free Quote</span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
