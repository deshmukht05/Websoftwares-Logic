import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Clock, Calendar, Users, CheckCircle2, ShieldCheck } from 'lucide-react';
import coursesData from '../api/courses.json';
import { useSEO } from '../hooks/useSEO';
import Breadcrumb from '../components/common/Breadcrumb';

export default function CourseDetailsPage({ openModal }) {
  const { slug } = useParams();
  const course = useMemo(
    () => coursesData.tracks.find((c) => c.slug === slug || c.id === slug) || coursesData.tracks[0],
    [slug]
  );

  useSEO(`/courses/${course.slug}`, {
    title: `${course.title} | Curriculum & Live Demo - Web Solutions`,
    description: course.shortDesc,
    schemaType: 'Course',
    path: `/courses/${course.slug}`,
  });

  const otherCourses = coursesData.tracks.filter((c) => c.id !== course.id);

  return (
    <div className="ws-animate-fade">
      {/* Black + #8E1523 Header Background */}
      <section className="ws-hero-bg border-b border-white/10 py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            dark
            items={[
              { label: 'Courses', path: '/courses' },
              { label: course.title },
            ]}
            className="mb-5"
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-brand-light border border-white/15 mb-3">
                {course.category} · {course.level}
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
                {course.title}{' '}
                <span className="font-display text-brand-light font-bold">Track</span>
              </h1>
              <p className="mt-3 text-neutral-300 text-base leading-relaxed">{course.shortDesc}</p>
              <div className="mt-5 flex flex-wrap gap-4 text-xs text-neutral-300 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-light" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-brand-light" />
                  {course.nextBatch}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-brand-light" />
                  {course.students}+ learners
                </span>
              </div>
            </div>

            <div className="lg:col-span-4 bg-white text-obsidian rounded-2xl p-6 shadow-xl border border-white/15">
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold">{course.price}</span>
                <span className="text-sm text-neutral-400 line-through">{course.originalPrice}</span>
              </div>
              <div className="mt-5 space-y-2.5">
                <button
                  type="button"
                  onClick={() => openModal({ type: 'demo', subject: course.title })}
                  className="w-full py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-bold text-sm transition-colors cursor-pointer"
                >
                  Register for Free Demo
                </button>
                <button
                  type="button"
                  onClick={() => openModal({ type: 'brochure', brochureKind: 'courses' })}
                  className="w-full py-2.5 rounded-xl border border-neutral-300 hover:bg-brand-soft text-obsidian font-semibold text-sm transition-colors cursor-pointer"
                >
                  View Printable Brochure
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white rounded-2xl border border-neutral-200 p-6">
            <h2 className="text-xl font-bold text-obsidian mb-4">What You Will Build &amp; Achieve</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {course.outcomes.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-neutral-700">
                  <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-neutral-200 p-6">
            <h2 className="text-xl font-bold text-obsidian mb-4">Structured Week-by-Week Syllabus</h2>
            <div className="space-y-3">
              {course.syllabus.map((mod) => (
                <div
                  key={mod.week}
                  className="p-4 rounded-xl bg-brand-soft/60 border border-brand-border/70"
                >
                  <span className="text-xs font-bold text-brand-dark uppercase">{mod.week}</span>
                  <h3 className="text-base font-bold text-obsidian mt-0.5">{mod.title}</h3>
                  <p className="text-sm text-neutral-600 mt-1">{mod.topics}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-neutral-200 p-6">
            <div className="flex items-center gap-2 text-obsidian font-bold mb-2">
              <ShieldCheck className="w-5 h-5 text-brand" />
              <h3>QR-Verifiable Certificate</h3>
            </div>
            <p className="text-sm text-neutral-600 leading-relaxed">
              Verify anytime on{' '}
              <Link to="/verify.html" className="text-brand-dark font-semibold hover:underline">
                verify.html
              </Link>
              .
            </p>
          </div>
          <div className="bg-white rounded-2xl border border-neutral-200 p-6">
            <h3 className="font-bold text-obsidian mb-3">Explore Other Tracks</h3>
            <div className="space-y-2">
              {otherCourses.map((other) => (
                <Link
                  key={other.id}
                  to={`/courses/${other.slug}`}
                  className="block p-3 rounded-xl border border-neutral-200 hover:border-brand hover:bg-brand-soft/50 transition-colors"
                >
                  <p className="text-sm font-semibold text-obsidian">{other.title}</p>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    {other.duration} · {other.price}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
