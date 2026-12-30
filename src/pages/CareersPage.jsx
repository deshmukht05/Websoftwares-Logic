import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import {
  Briefcase,
  Search,
  MapPin,
  Clock,
  Laptop,
  X,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import careersData from '../api/careers.json';
import Breadcrumb from '../components/common/Breadcrumb';
import ScrollReveal from '../components/common/ScrollReveal';

function JobApplyModal({ job, onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    portfolio: '',
    note: '',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@')) {
      setError('Please enter your full name and a valid email address.');
      return;
    }
    onSuccess(`Application submitted for ${job.title}. We will reach out at ${form.email.trim()}.`);
  };

  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] flex flex-col overflow-hidden border border-neutral-300"
      >
        <div className="flex items-start justify-between px-6 py-4 border-b border-brand-border bg-brand-soft shrink-0">
          <div>
            <p className="text-xs font-bold text-brand uppercase tracking-wider">
              {job.department}
            </p>
            <h2 id="apply-modal-title" className="text-lg font-extrabold text-obsidian mt-0.5">
              Apply — {job.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="p-1.5 rounded-lg text-neutral-500 hover:text-obsidian hover:bg-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {error && (
            <p className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          <div>
            <label className="block text-xs font-bold text-obsidian mb-1.5">Full Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Priya Kulkarni"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-obsidian mb-1.5">Email Address *</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-obsidian mb-1.5">
              GitHub / Portfolio / Resume Link
            </label>
            <input
              type="url"
              value={form.portfolio}
              onChange={(e) => setForm({ ...form, portfolio: e.target.value })}
              placeholder="https://github.com/username"
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-obsidian mb-1.5">
              Short Introduction
            </label>
            <textarea
              rows={3}
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="Share relevant projects, testing experience, or availability..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25 resize-none"
            />
          </div>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-neutral-300 text-sm font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-dark text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}

export default function CareersPage({ showToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [department, setDepartment] = useState('All');
  const [jobType, setJobType] = useState('All');
  const [workMode, setWorkMode] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return careersData.jobs.filter((job) => {
      const matchesDept = department === 'All' || job.department === department;
      const matchesType = jobType === 'All' || job.type === jobType;
      const matchesMode = workMode === 'All' || job.mode === workMode;
      const matchesQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.skills.some((skill) => skill.toLowerCase().includes(q));
      return matchesDept && matchesType && matchesMode && matchesQuery;
    });
  }, [searchQuery, department, jobType, workMode]);

  const resetFilters = () => {
    setSearchQuery('');
    setDepartment('All');
    setJobType('All');
    setWorkMode('All');
  };

  return (
    <div className="bg-neutral-100 min-h-[80vh] ws-animate-fade">
      {/* Black & #8E1523 Combined Header Background */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-14 overflow-hidden">
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Careers' }]} className="mb-7" />

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-neutral-100 text-xs font-semibold mb-3 border border-white/15">
                <Briefcase className="w-3.5 h-3.5 text-brand-light" />
                <span>Careers at Web Solutions</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08]">
                Build Software &amp;{' '}
                <span className="font-display text-brand-light font-bold">Mentor Developers</span>
              </h1>
              <p className="mt-3 text-neutral-300 text-sm sm:text-base">
                Join our engineering, QA, design, and live mentorship teams in Nagpur or remotely
                across India.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="px-4 py-3 rounded-2xl bg-black/45 backdrop-blur-md border border-white/15 text-center">
                <p className="text-2xl font-extrabold text-white">{careersData.jobs.length}</p>
                <p className="text-[11px] uppercase tracking-wider text-neutral-300">Open Roles</p>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-black/60 backdrop-blur-md border border-brand/40 text-center">
                <p className="text-2xl font-extrabold text-brand-light">Remote</p>
                <p className="text-[11px] uppercase tracking-wider text-neutral-300">&amp; Nagpur</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <ScrollReveal>
          <div className="bg-white rounded-2xl border border-neutral-300/90 p-5 shadow-md shadow-black/[0.06] space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="relative md:col-span-6">
                <Search className="w-4 h-4 text-neutral-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search roles, skills (React, QA, C++), or location..."
                  aria-label="Search open positions"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
                />
              </div>
              <div className="md:col-span-3">
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  aria-label="Filter by job type"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm font-medium text-obsidian bg-neutral-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  {careersData.types.map((t) => (
                    <option key={t} value={t}>
                      {t === 'All' ? 'All Job Types' : t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="md:col-span-3">
                <select
                  value={workMode}
                  onChange={(e) => setWorkMode(e.target.value)}
                  aria-label="Filter by work mode"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm font-medium text-obsidian bg-neutral-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand"
                >
                  {careersData.modes.map((m) => (
                    <option key={m} value={m}>
                      {m === 'All' ? 'All Work Modes' : m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-200">
              <div className="flex flex-wrap gap-2">
                {careersData.departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setDepartment(dept)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      department === dept
                        ? 'bg-obsidian text-white shadow-xs'
                        : 'bg-neutral-100 border border-neutral-300 text-obsidian hover:bg-brand-soft hover:border-brand hover:text-brand'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs font-medium text-neutral-600">
                <span>
                  Showing <strong className="text-obsidian">{filteredJobs.length}</strong> of{' '}
                  {careersData.jobs.length} roles
                </span>
                {(searchQuery || department !== 'All' || jobType !== 'All' || workMode !== 'All') && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-brand hover:text-brand-dark font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-neutral-400 p-10 text-center shadow-sm">
            <Briefcase className="w-9 h-9 text-neutral-400 mx-auto mb-3" />
            <h2 className="text-base font-bold text-obsidian">No matching positions found</h2>
            <p className="text-sm text-neutral-700 mt-1">
              Try clearing one of your filters or searching with a broader keyword.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 px-4 py-2 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold cursor-pointer"
            >
              Show All Roles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {filteredJobs.map((job, idx) => (
              <ScrollReveal key={job.id} delay={Math.min(idx * 80, 240)}>
                <article className="group bg-white rounded-2xl border border-neutral-300/90 border-l-4 border-l-brand p-6 shadow-md shadow-black/[0.06] hover:border-brand hover:shadow-xl hover:shadow-black/10 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-obsidian text-xs font-bold border border-neutral-300">
                          {job.department}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-brand-soft text-brand-dark text-xs font-semibold border border-brand-border">
                          {job.type}
                        </span>
                        <span className="text-xs font-medium text-neutral-600">{job.posted}</span>
                      </div>

                      <h2 className="text-xl font-extrabold text-obsidian group-hover:text-brand transition-colors">
                        {job.title}
                      </h2>
                      <p className="text-sm text-neutral-700 leading-relaxed">{job.summary}</p>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-neutral-600 pt-1">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-brand" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Laptop className="w-3.5 h-3.5 text-brand" />
                          {job.mode}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand" />
                          {job.duration}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="shrink-0 px-5 py-2.5 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
                    >
                      Apply Now
                    </button>
                  </div>

                  <div className="mt-5 p-4 rounded-xl bg-neutral-50 border border-neutral-200 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-obsidian mb-2.5">
                        Key Responsibilities
                      </h3>
                      <ul className="space-y-1.5">
                        {job.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs font-medium text-neutral-800"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-brand mt-0.5 shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-obsidian mb-2.5">
                        Skills
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {job.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-white border border-brand-border text-xs font-semibold text-obsidian"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>

      {selectedJob && (
        <JobApplyModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onSuccess={(msg) => {
            setSelectedJob(null);
            showToast?.(msg, 'success');
          }}
        />
      )}
    </div>
  );
}
