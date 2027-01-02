import React, { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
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
import HeroBackdrop from '../components/common/HeroBackdrop';
import ScrollReveal from '../components/common/ScrollReveal';
import heroCoursesBg from '../assets/hero-courses-bg.jpg';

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
      {/* Twilight Coding Studio Hero Header with Balanced Scrim & Staggered Fade-In */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-14 sm:pt-12 sm:pb-16 overflow-hidden">
        <HeroBackdrop image={heroCoursesBg} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Courses' }]} className="mb-7" />

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <span
                style={{ '--delay': '60ms' }}
                className="ws-hero-stagger inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian/55 backdrop-blur-md border border-white/20 text-[11px] font-bold uppercase tracking-wider text-neutral-100"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-light" />
                <span>2027 Live Batches · Web Dev, QA &amp; Core Code</span>
              </span>

              <h1
                style={{ '--delay': '150ms' }}
                className="ws-hero-stagger text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] leading-[1.06] text-white drop-shadow-[0_2px_16px_rgba(8,2,18,0.45)]"
              >
                IT Courses &amp;{' '}
                <span className="font-display text-brand-light font-bold">Live Training</span> in
                Nagpur
              </h1>

              <p
                style={{ '--delay': '240ms' }}
                className="ws-hero-stagger text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl"
              >
                Every web development, software testing, and programming track we teach—from C, C++
                and Python to full-stack React and Playwright automation. Learn in live interactive
                cohorts or 1-on-1 mentorship.
              </p>

              <div
                style={{ '--delay': '330ms' }}
                className="ws-hero-stagger flex flex-wrap items-center gap-3 pt-1"
              >
                <button
                  type="button"
                  onClick={() =>
                    openModal({ type: 'demo', subject: 'Live Project IT Training Demo' })
                  }
                  className="ws-btn-press inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-semibold cursor-pointer"
                >
                  <PlayCircle className="w-4 h-4 text-white" />
                  <span>Book Free Demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'brochure', brochureKind: 'courses' })}
                  className="ws-btn-sweep inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-obsidian/45 backdrop-blur-md text-white border border-white/25 text-sm font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4 text-brand-light" />
                  <span>Download Brochure</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div
                style={{ '--delay': '220ms' }}
                className="ws-hero-stagger ws-glass-card rounded-2xl text-white p-6"
              >
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-light">
                  Training Snapshot
                </p>
                <div className="mt-4 space-y-3.5">
                  {COHORT_HIGHLIGHTS.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="flex items-center gap-3.5 pb-3 border-b border-white/12 last:border-b-0 last:pb-0"
                    >
                      <div className="w-9 h-9 rounded-xl bg-brand/25 border border-brand-light/25 text-brand-light flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-neutral-300">
                          {label}
                        </p>
                        <p className="text-sm font-semibold text-white">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {bannerOpen && (
                <div
                  style={{ '--delay': '320ms' }}
                  className="ws-hero-stagger ws-glass-card rounded-2xl p-4 relative text-white"
                >
                  <button
                    type="button"
                    onClick={() => setBannerOpen(false)}
                    aria-label="Dismiss proof banner"
                    className="absolute top-3 right-3 p-1 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="flex items-start gap-3 pr-6">
                    <div className="w-9 h-9 rounded-xl bg-brand/25 border border-brand-light/30 text-brand-light flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        &ldquo;Will I get a real, verifiable certificate?&rdquo;
                      </p>
                      <p className="text-xs text-neutral-200 mt-0.5 leading-relaxed">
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {filteredTracks.map((course, idx) => (
              <ScrollReveal
                key={course.id}
                delay={(idx % 3) * 110}
                className="w-full h-full"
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
    </div>
  );
}
