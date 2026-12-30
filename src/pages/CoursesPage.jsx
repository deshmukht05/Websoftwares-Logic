import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  X,
  ShieldCheck,
  PlayCircle,
  Download,
  Users,
  Sparkles,
  Laptop,
  Bug,
  Webhook,
  Database,
  Blocks,
  Layers,
  GitBranch,
  Code2,
} from 'lucide-react';
import coursesData from '../api/courses.json';
import CourseCard from '../components/common/CourseCard';
import Breadcrumb from '../components/common/Breadcrumb';
import ScrollReveal from '../components/common/ScrollReveal';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const TECH_ROW_WEB = [
  { name: 'HTML5', iconUrl: `${DEVICON}/html5/html5-original.svg` },
  { name: 'CSS3', iconUrl: `${DEVICON}/css3/css3-original.svg` },
  { name: 'JavaScript', iconUrl: `${DEVICON}/javascript/javascript-original.svg` },
  { name: 'TypeScript', iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
  { name: 'React', iconUrl: `${DEVICON}/react/react-original.svg` },
  { name: 'Redux', iconUrl: `${DEVICON}/redux/redux-original.svg` },
  { name: 'Next.js', iconUrl: `${DEVICON}/nextjs/nextjs-original.svg` },
  { name: 'Tailwind CSS', iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  { name: 'Bootstrap', iconUrl: `${DEVICON}/bootstrap/bootstrap-original.svg` },
  { name: 'Node.js', iconUrl: `${DEVICON}/nodejs/nodejs-original.svg` },
  { name: 'Express', iconUrl: `${DEVICON}/express/express-original.svg` },
  { name: 'MySQL', iconUrl: `${DEVICON}/mysql/mysql-original.svg` },
  { name: 'PostgreSQL', iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
  { name: 'MongoDB', iconUrl: `${DEVICON}/mongodb/mongodb-original.svg` },
  { name: 'PHP', iconUrl: `${DEVICON}/php/php-original.svg` },
  { name: 'Laravel', iconUrl: `${DEVICON}/laravel/laravel-original.svg` },
  { name: 'Git', iconUrl: `${DEVICON}/git/git-original.svg` },
  { name: 'GitHub', iconUrl: `${DEVICON}/github/github-original.svg` },
];

const TECH_ROW_QA_CORE = [
  { name: 'Manual Testing', FallbackIcon: Bug },
  { name: 'Playwright', iconUrl: `${DEVICON}/playwright/playwright-original.svg` },
  { name: 'Selenium', iconUrl: `${DEVICON}/selenium/selenium-original.svg` },
  { name: 'Cypress', iconUrl: `${DEVICON}/cypressio/cypressio-original.svg` },
  { name: 'Cucumber', iconUrl: `${DEVICON}/cucumber/cucumber-plain.svg` },
  { name: 'Postman', iconUrl: `${DEVICON}/postman/postman-original.svg` },
  { name: 'Jira', iconUrl: `${DEVICON}/jira/jira-original.svg` },
  { name: 'REST APIs', FallbackIcon: Webhook },
  { name: 'SQL Validation', FallbackIcon: Database },
  { name: 'Pytest', iconUrl: `${DEVICON}/pytest/pytest-original.svg` },
  { name: 'C', iconUrl: `${DEVICON}/c/c-original.svg` },
  { name: 'C++17', iconUrl: `${DEVICON}/cplusplus/cplusplus-original.svg` },
  { name: 'OOP', FallbackIcon: Blocks },
  { name: 'STL', FallbackIcon: Layers },
  { name: 'Data Structures', FallbackIcon: GitBranch },
  { name: 'Python 3', iconUrl: `${DEVICON}/python/python-original.svg` },
  { name: 'FastAPI', iconUrl: `${DEVICON}/fastapi/fastapi-original.svg` },
  { name: 'Docker', iconUrl: `${DEVICON}/docker/docker-original.svg` },
];

const COHORT_HIGHLIGHTS = [
  { icon: Laptop, label: 'Format', value: 'Live Online & 1-on-1' },
  { icon: Users, label: 'Batch Size', value: 'Small Mentor-Led Cohorts' },
  { icon: ShieldCheck, label: 'Credential', value: 'QR-Verified Certificate' },
];

function TechPill({ tech, variant = 'primary' }) {
  const [imgFailed, setImgFailed] = useState(false);
  const Fallback = tech.FallbackIcon || Code2;

  return (
    <span
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-obsidian whitespace-nowrap border ${
        variant === 'primary'
          ? 'bg-brand-soft/75 border-brand-border'
          : 'bg-secondary-soft/75 border-secondary-border'
      }`}
    >
      {tech.iconUrl && !imgFailed ? (
        <img
          src={tech.iconUrl}
          alt=""
          aria-hidden="true"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-4 h-4 object-contain shrink-0"
        />
      ) : (
        <Fallback className="w-4 h-4 text-brand shrink-0" />
      )}
      <span>{tech.name}</span>
    </span>
  );
}

export default function CoursesPage({ openModal }) {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [category, setCategory] = useState(
    coursesData.categories.includes(initialCat) ? initialCat : 'All'
  );
  const [bannerOpen, setBannerOpen] = useState(true);

  const filteredTracks = useMemo(() => {
    return coursesData.tracks.filter(
      (course) => category === 'All' || course.category === category
    );
  }, [category]);

  return (
    <div className="ws-animate-fade bg-white">
      {/* Black & #8E1523 Combined Header Background */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-14 sm:pt-12 sm:pb-16 overflow-hidden">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Courses' }]} className="mb-7" />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-wider text-neutral-100">
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                <span>2027 Live Batches · Web Dev, QA &amp; Core Code</span>
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.06] text-white">
                IT Courses &amp;{' '}
                <span className="font-display text-brand-light font-bold">Live Training</span> in
                Nagpur
              </h1>

              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-2xl">
                Every web development, software testing, and programming track we teach—from C, C++
                and Python to full-stack React and Playwright automation. Learn in live interactive
                cohorts or 1-on-1 mentorship.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    openModal({ type: 'demo', subject: 'Live Project IT Training Demo' })
                  }
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-semibold shadow-lg shadow-black/30 transition-colors cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-white" />
                  <span>Book Free Demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'brochure', brochureKind: 'courses' })}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-brand-light" />
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl bg-black/50 backdrop-blur-md text-white p-6 border border-white/15 shadow-xl">
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-light">
                  Training Snapshot
                </p>
                <div className="mt-4 space-y-3.5">
                  {COHORT_HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3.5 pb-3 border-b border-white/10 last:border-b-0 last:pb-0"
                    >
                      <div className="w-9 h-9 rounded-xl bg-brand/20 text-brand-light flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                          {label}
                        </p>
                        <p className="text-sm font-semibold text-white">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {bannerOpen && (
                <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 relative text-white">
                  <button
                    type="button"
                    onClick={() => setBannerOpen(false)}
                    aria-label="Dismiss proof banner"
                    className="absolute top-3 right-3 p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="flex items-start gap-3 pr-6">
                    <div className="w-9 h-9 rounded-xl bg-brand/20 border border-brand/35 text-brand-light flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        &ldquo;Will I get a real, verifiable certificate?&rdquo;
                      </p>
                      <p className="text-xs text-neutral-300 mt-0.5 leading-relaxed">
                        Every graduate gets a unique QR-backed credential linked to their capstone
                        project.
                      </p>
                      <Link
                        to="/verify.html"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-brand-light hover:text-white"
                      >
                        <span>Verify in our registry</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technologies & Tools Marquee Strip WITH ICONS */}
      <section className="bg-white border-b border-neutral-200 py-10 overflow-hidden">
        <ScrollReveal>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500 text-center">
              Technologies and tools you&apos;ll learn here
            </h2>
          </div>

          <div className="ws-marquee-track space-y-3 relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent z-10" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent z-10" />

            <div className="ws-marquee-left gap-3">
              {[...TECH_ROW_WEB, ...TECH_ROW_WEB].map((tech, idx) => (
                <TechPill key={`web-${tech.name}-${idx}`} tech={tech} variant="primary" />
              ))}
            </div>

            <div className="ws-marquee-right gap-3">
              {[...TECH_ROW_QA_CORE, ...TECH_ROW_QA_CORE].map((tech, idx) => (
                <TechPill key={`qa-${tech.name}-${idx}`} tech={tech} variant="secondary" />
              ))}
            </div>
          </div>

          <p className="mt-6 px-4 text-center text-[11px] text-neutral-400 max-w-3xl mx-auto">
            Tool and framework names and logos are shown solely to indicate the technologies covered
            in our curriculum and belong to their respective owners.
          </p>
        </ScrollReveal>
      </section>

      {/* Course Catalog — High-Contrast Light Canvas */}
      <section className="bg-neutral-100 border-b border-neutral-200/90 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {coursesData.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    category === cat
                      ? 'bg-obsidian text-white shadow-xs'
                      : 'bg-white border border-neutral-300 text-obsidian hover:border-brand hover:text-brand'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-neutral-600">
              Showing <strong className="text-obsidian">{filteredTracks.length}</strong> live tracks
            </span>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-7">
            {filteredTracks.map((course, idx) => (
              <ScrollReveal
                key={course.id}
                delay={(idx % 2) * 110}
                className="h-full flex"
              >
                <CourseCard
                  course={course}
                  showOutcomes
                  onBookDemo={(title) => openModal({ type: 'demo', subject: title })}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compare Learning Plans — High-Contrast Tier Cards */}
      <section id="compare" className="bg-white py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-soft border border-brand-border text-xs font-bold uppercase tracking-wider text-brand-dark">
              Compare Learning Plans
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-obsidian">
              Choose the <span className="font-display text-highlight">Right Training Tier</span>
            </h2>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-7 items-stretch">
            {coursesData.comparisonPlans.map((plan, idx) => (
              <ScrollReveal key={plan.id} delay={idx * 110} className="h-full">
                <div
                  className={`h-full rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
                    plan.featured
                      ? 'bg-obsidian text-white border-2 border-brand shadow-2xl shadow-black/25 md:-translate-y-2'
                      : 'bg-white text-obsidian border border-neutral-300/90 border-t-4 border-t-brand shadow-md shadow-black/[0.06] hover:shadow-xl hover:border-brand hover:-translate-y-1'
                  }`}
                >
                  <div>
                    {plan.featured && (
                      <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold bg-brand text-white">
                        Recommended
                      </span>
                    )}
                    <h3 className="text-xl font-extrabold">{plan.name}</h3>
                    <p
                      className={`mt-1 text-xs font-medium ${
                        plan.featured ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {plan.audience}
                    </p>
                    <p className="mt-4 text-3xl font-extrabold">{plan.price}</p>
                    <ul
                      className={`mt-6 space-y-3 rounded-xl p-4 border ${
                        plan.featured
                          ? 'bg-white/5 border-white/10'
                          : 'bg-neutral-50 border-neutral-200'
                      }`}
                    >
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              plan.featured ? 'text-brand-light' : 'text-brand'
                            }`}
                          />
                          <span
                            className={
                              plan.featured ? 'text-neutral-100' : 'text-obsidian font-medium'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal({ type: 'demo', subject: `${plan.name} Free Demo` })}
                    className={`mt-8 w-full py-3 rounded-xl font-semibold text-sm shadow-xs transition-all cursor-pointer ${
                      plan.featured
                        ? 'bg-brand hover:bg-brand-dark text-white font-bold'
                        : 'bg-obsidian hover:bg-brand text-white'
                    }`}
                  >
                    Register for Free Demo
                  </button>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
