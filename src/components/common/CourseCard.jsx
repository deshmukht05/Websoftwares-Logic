import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, Layers, Check } from 'lucide-react';
import courseCppImg from '../../assets/course-cpp.jpg';
import courseFullstackImg from '../../assets/course-fullstack.jpg';
import coursePythonImg from '../../assets/course-python.jpg';
import courseQaImg from '../../assets/course-qa.jpg';

const COURSE_IMAGES = {
  'cpp-foundations': courseCppImg,
  'fullstack-react-node': courseFullstackImg,
  'python-automation': coursePythonImg,
  'software-testing-qa': courseQaImg,
};

function shortDuration(duration = '') {
  const match = duration.match(/(\d+\s*Weeks?)/i);
  return match ? match[1] : duration;
}

export default function CourseCard({ course, onBookDemo, showOutcomes = false }) {
  const bgImg = COURSE_IMAGES[course.id] || courseFullstackImg;
  const compactDur = shortDuration(course.duration);

  return (
    <article className="group relative w-full h-full rounded-[28px] overflow-hidden min-h-[490px] bg-obsidian text-white shadow-xl shadow-black/25 hover:shadow-2xl hover:shadow-brand/30 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between border border-white/15">
      {/* Full-Bleed Vertical 3D Illustration */}
      <img
        src={bgImg}
        alt={course.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
      />

      {/* Progressive Bottom Frosted Blur (Sample Card Style) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] backdrop-blur-md"
        style={{
          maskImage: 'linear-gradient(to top, #000 58%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to top, #000 58%, transparent 100%)',
        }}
      />

      {/* Smooth Dark Purple-Midnight Gradient Veil for Crisp White Text */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(12, 12, 16, 0.94) 0%, rgba(14, 14, 18, 0.80) 36%, rgba(14, 14, 18, 0.20) 60%, rgba(14, 14, 18, 0.04) 100%)',
        }}
      />

      {/* Top Floating White Pill Badge (Prime Pick Style) */}
      <div className="relative z-10 p-4 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 text-obsidian text-xs font-bold shadow-md shadow-black/20">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
          <span>{showOutcomes ? course.badge : course.category}</span>
        </span>

        {showOutcomes && course.nextBatch && (
          <span className="px-2.5 py-1 rounded-full bg-obsidian/70 backdrop-blur-md border border-white/20 text-[11px] font-semibold text-neutral-100">
            {course.nextBatch}
          </span>
        )}
      </div>

      {/* Bottom Overlay Details */}
      <div className="relative z-10 px-5 pb-5 pt-28 flex flex-col justify-end">
        {/* Bold Price Headline */}
        <div className="flex items-baseline gap-2.5">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            {course.price}
          </span>
          {course.originalPrice && (
            <span className="text-xs font-medium text-neutral-300/80 line-through">
              {course.originalPrice}
            </span>
          )}
        </div>

        {/* Left Title/Tags + Right 2-Metric Spec Strip */}
        <div className="mt-2.5 flex items-end justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h3 className="text-[15px] font-bold text-white leading-snug line-clamp-2">
              {course.title}
            </h3>
            <p className="mt-1 text-xs text-neutral-300 truncate">
              {course.tags.slice(0, 3).join(' · ')}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0 pl-2">
            <div className="text-left">
              <div className="flex items-center gap-1 text-xs font-bold text-white">
                <Clock className="w-3.5 h-3.5 text-brand-light shrink-0" />
                <span>{compactDur}</span>
              </div>
              <p className="text-[10px] text-neutral-300/90 mt-0.5">Live Track</p>
            </div>

            <div className="h-7 w-px bg-white/20" aria-hidden="true" />

            <div className="text-left">
              <div className="flex items-center gap-1 text-xs font-bold text-white">
                <Layers className="w-3.5 h-3.5 text-brand-light shrink-0" />
                <span>{course.rating}</span>
              </div>
              <p className="text-[10px] text-neutral-300/90 mt-0.5">Rating</p>
            </div>
          </div>
        </div>

        {showOutcomes && course.outcomes?.length > 0 && (
          <ul className="mt-3.5 space-y-1.5 border-t border-white/15 pt-3">
            {course.outcomes.slice(0, 2).map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2 text-[11px] font-medium text-neutral-200 leading-snug"
              >
                <Check className="w-3.5 h-3.5 text-brand-light shrink-0 mt-0.5" />
                <span className="line-clamp-1">{outcome}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Hairline Divider + Footer Actions */}
        <div className="mt-4 pt-3.5 border-t border-white/20 flex items-center justify-between gap-2">
          <Link
            to={`/courses/${course.slug}`}
            className="text-xs font-semibold text-white underline underline-offset-4 decoration-white/60 hover:text-brand-light hover:decoration-brand-light transition-colors"
          >
            {showOutcomes ? 'Full Syllabus' : 'View Syllabus'}
          </Link>

          <button
            type="button"
            onClick={() => onBookDemo(course.title)}
            className="ws-btn-press px-4 py-1.5 rounded-full bg-[#6D12A3] hover:bg-brand-dark text-white text-xs font-semibold cursor-pointer"
          >
            {showOutcomes ? 'Register for Demo' : 'Book Free Demo'}
          </button>
        </div>
      </div>
    </article>
  );
}
