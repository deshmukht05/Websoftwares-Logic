import React from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Users,
  ShieldCheck,
  Rocket,
  ArrowRight,
  Sparkles,
  UserRound,
} from 'lucide-react';
import aboutData from '../api/about.json';
import Breadcrumb from '../components/common/Breadcrumb';
import ScrollReveal from '../components/common/ScrollReveal';

const VALUE_ICONS = { Code2, Users, ShieldCheck, Rocket };

export default function AboutPage({ openModal }) {
  return (
    <div className="ws-animate-fade">
      {/* Black & #8E1523 Combined Header Background — Split Stats Layout */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-16 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'About' }]} className="mb-8" />

          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-neutral-100">
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                <span>About Web Solutions · Nagpur, India</span>
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-white">
                Practicing Engineers{' '}
                <span className="font-display text-brand-light font-bold">
                  Building &amp; Mentoring
                </span>
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                We are an EdTech and software engineering studio dedicated to helping learners build
                real-world coding confidence while delivering reliable web and billing software for
                businesses.
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
              {aboutData.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-black/50 backdrop-blur-md border border-white/15 p-5 shadow-xl"
                >
                  <p className="text-2xl sm:text-3xl font-extrabold text-brand-light">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-neutral-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Story & Mission */}
      <section className="bg-neutral-100 border-b border-neutral-200/90 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-7">
            {aboutData.story.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 110} className="h-full">
                <article className="h-full bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-8 shadow-md shadow-black/[0.06] hover:shadow-xl hover:border-brand transition-all duration-300">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
                    {item.badge}
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold text-obsidian">{item.title}</h2>
                  <p className="mt-3 text-sm sm:text-base text-neutral-700 leading-relaxed">
                    {item.body}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white border-b border-neutral-200 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
              How We Think
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-obsidian">
              Principles Behind{' '}
              <span className="font-display text-highlight">Every Cohort &amp; Build</span>
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.values.map((val, idx) => {
              const Icon = VALUE_ICONS[val.icon] || Code2;
              return (
                <ScrollReveal key={val.id} delay={idx * 90} className="h-full">
                  <div className="group h-full p-6 rounded-2xl bg-neutral-50 border border-neutral-300/90 border-t-4 border-t-brand shadow-md shadow-black/[0.06] hover:bg-white hover:shadow-xl hover:border-brand hover:-translate-y-1 transition-all duration-300">
                    <div className="w-11 h-11 rounded-xl bg-obsidian group-hover:bg-brand text-white flex items-center justify-center shadow-sm mb-4 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-extrabold text-obsidian">{val.title}</h3>
                    <p className="mt-2 text-sm text-neutral-700 leading-relaxed">{val.desc}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team & Mentorship Roles */}
      <section className="bg-neutral-100 border-b border-neutral-200/90 py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
              Our Studio Desk
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-obsidian">
              Engineering &amp;{' '}
              <span className="font-display text-highlight">Mentorship Leadership</span>
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {aboutData.teamRoles.map((member, idx) => (
              <ScrollReveal key={member.id} delay={idx * 90} className="h-full">
                <article className="group h-full bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-6 shadow-md shadow-black/[0.06] hover:shadow-xl hover:border-brand hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                  <div>
                    <div className="w-12 h-12 rounded-full bg-obsidian group-hover:bg-brand text-white flex items-center justify-center mb-4 transition-colors">
                      <UserRound className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-extrabold text-obsidian">{member.role}</h3>
                    <p className="mt-1 text-xs font-bold text-brand-dark">{member.focus}</p>
                    <p className="mt-3 text-xs text-neutral-700 leading-relaxed">{member.bio}</p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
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
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-semibold shadow-lg shadow-black/30 transition-colors"
              >
                <span>Explore Courses</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openModal({ type: 'quote', subject: 'General Studio Inquiry' })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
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
