import React from 'react';
import projectsData from '../api/projects.json';
import Breadcrumb from '../components/common/Breadcrumb';

export default function ProjectsPage({ openModal }) {
  return (
    <div className="ws-animate-fade">
      {/* Black + #8E1523 Header Background — Left Accent Bar Editorial Layout */}
      <section className="ws-hero-bg border-b border-white/10 pt-10 pb-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Projects' }]} className="mb-7" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-4 border-brand pl-5 sm:pl-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-light">
                Portfolio &amp; Case Studies
              </span>
              <h1 className="mt-1.5 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Live Projects{' '}
                <span className="font-display text-brand-light font-bold">
                  Engineered &amp; Shipped
                </span>
              </h1>
              <p className="mt-3 text-neutral-300 text-sm sm:text-base">
                Production software delivered for businesses alongside live student capstone
                platforms.
              </p>
            </div>

            <div className="flex items-center gap-6 shrink-0 bg-white/10 backdrop-blur-md px-5 py-3.5 rounded-2xl border border-white/15">
              <div>
                <p className="text-2xl font-extrabold text-white">{projectsData.length}+</p>
                <p className="text-xs text-neutral-300 font-medium">Featured Builds</p>
              </div>
              <div className="h-8 w-px bg-white/15" />
              <div>
                <p className="text-2xl font-extrabold text-brand-light">100%</p>
                <p className="text-xs text-neutral-300 font-medium">Production Code</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          {projectsData.map((proj) => (
            <article
              key={proj.id}
              className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className={`p-6 bg-gradient-to-br ${proj.gradient} text-white`}>
                <span className="text-[11px] font-bold uppercase px-2.5 py-1 rounded-full bg-white/15">
                  {proj.liveStatus}
                </span>
                <h2 className="mt-3 text-lg font-bold">{proj.title}</h2>
                <p className="text-xs text-white/80 mt-1">{proj.metrics}</p>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-neutral-600 leading-relaxed">{proj.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-brand-soft text-obsidian border border-brand-border/60 text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openModal({ type: 'quote', subject: `Project Inquiry: ${proj.title}` })
                  }
                  className="mt-6 w-full py-2.5 rounded-xl border border-neutral-300 hover:border-brand hover:bg-brand hover:text-white text-obsidian text-sm font-semibold transition-colors cursor-pointer"
                >
                  Request Free Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
