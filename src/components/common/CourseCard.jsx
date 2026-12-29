import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Check } from 'lucide-react';

export default function CourseCard({ course, onBookDemo, showOutcomes = false }) {
  return (
    <article className="group bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand p-6 shadow-md shadow-black/[0.06] hover:shadow-xl hover:shadow-black/10 hover:border-brand hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-neutral-100 text-obsidian border border-neutral-300">
            {showOutcomes ? course.badge : course.category}
          </span>
          {showOutcomes ? (
            <span className="text-xs font-semibold text-neutral-600">{course.nextBatch}</span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-soft border border-brand-border text-xs font-bold text-brand-dark">
              <Star className="w-3.5 h-3.5 fill-brand text-brand" />
              {course.rating}
            </span>
          )}
        </div>

        <h3 className="text-lg font-extrabold text-obsidian group-hover:text-brand transition-colors">
          {course.title}
        </h3>
        <p className="mt-2 text-sm text-neutral-700 leading-relaxed">{course.shortDesc}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {course.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md bg-brand-soft text-obsidian text-xs font-semibold border border-brand-border"
            >
              {tag}
            </span>
          ))}
        </div>

        {showOutcomes && (
          <ul className="mt-5 space-y-2 bg-neutral-50 rounded-xl p-3.5 border border-neutral-200">
            {course.outcomes.slice(0, 3).map((outcome) => (
              <li
                key={outcome}
                className="flex items-start gap-2 text-xs font-medium text-obsidian"
              >
                <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 pt-4 border-t border-neutral-200 space-y-3.5">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-xl font-extrabold text-obsidian">{course.price}</span>
            <span className="ml-2 text-xs text-neutral-500 line-through">
              {course.originalPrice}
            </span>
          </div>
          <span className="text-xs font-semibold text-neutral-600">{course.duration}</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Link
            to={`/courses/${course.slug}`}
            className="text-center px-3 py-2.5 rounded-xl text-xs font-semibold border border-neutral-400 text-obsidian hover:border-obsidian hover:bg-neutral-100 transition-colors"
          >
            {showOutcomes ? 'Full Syllabus' : 'View Syllabus'}
          </Link>
          <button
            type="button"
            onClick={() => onBookDemo(course.title)}
            className="px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-obsidian hover:bg-brand shadow-xs transition-colors cursor-pointer"
          >
            {showOutcomes ? 'Register for Demo' : 'Book Free Demo'}
          </button>
        </div>
      </div>
    </article>
  );
}
