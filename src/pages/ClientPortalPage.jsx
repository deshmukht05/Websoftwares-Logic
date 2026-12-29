import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  ChevronUp,
  Video,
  BookOpen,
  Award,
  Shield,
  LogOut,
  CheckSquare,
  Square,
  Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import portalModulesData from '../api/portalModules.json';
import certificatesData from '../api/certificates.json';
import Breadcrumb from '../components/common/Breadcrumb';

const HANDBOOKS = [
  { id: 'hb-cpp', title: 'C & C++ Foundations Handbook', kind: 'courses', pages: '68 pages · PDF' },
  {
    id: 'hb-web',
    title: 'Services & Architecture Overview',
    kind: 'services',
    pages: '18 pages · PDF',
  },
];

export default function ClientPortalPage({ openModal, showToast }) {
  const { session, secondsLeft, logout } = useAuth();
  const [modules, setModules] = useState(portalModulesData);
  const [expandedId, setExpandedId] = useState(portalModulesData[0]?.id || null);

  const earnedCertificates = useMemo(() => Object.values(certificatesData), []);

  const stats = useMemo(() => {
    const allLessons = modules.flatMap((m) => m.lessons);
    const completed = allLessons.filter((l) => l.completed).length;
    const total = allLessons.length;
    const pct = total ? Math.round((completed / total) * 100) : 0;
    return { completed, total, pct };
  }, [modules]);

  const toggleLesson = (moduleId, lessonId) => {
    setModules((prev) =>
      prev.map((mod) =>
        mod.id !== moduleId
          ? mod
          : {
              ...mod,
              lessons: mod.lessons.map((lesson) =>
                lesson.id === lessonId ? { ...lesson, completed: !lesson.completed } : lesson
              ),
            }
      )
    );
    showToast?.('Progress updated.', 'success');
  };

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="bg-neutral-50 min-h-[82vh] ws-animate-fade">
      {/* Black + #8E1523 Header Background */}
      <section className="ws-hero-bg border-b border-white/10 pt-10 pb-10 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumb dark items={[{ label: 'Client Portal' }]} />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-brand-light text-xs font-semibold uppercase tracking-wide border border-white/15">
                  {session?.role || 'student'} portal
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-neutral-300 font-medium">
                  <Clock className="w-3.5 h-3.5 text-brand-light" />
                  Session TTL: {formatTimer(secondsLeft)}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                Welcome back,{' '}
                <span className="font-display text-brand-light font-bold">{session?.name}</span>
              </h1>
              <p className="text-sm text-neutral-300 mt-1">{session?.email}</p>
            </div>

            <button
              type="button"
              onClick={logout}
              className="self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-brand text-white border border-white/15 text-sm font-semibold transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-brand-dark text-xs font-semibold uppercase tracking-wider">
                <Video className="w-4 h-4" />
                Next Live Mentor Session
              </div>
              <h2 className="text-lg font-bold text-obsidian mt-2">
                Pointers, STL &amp; Capstone Q&amp;A
              </h2>
              <p className="text-sm text-neutral-600 mt-1">
                Wednesday · 7:30 PM – 8:30 PM IST · Google Meet
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                openModal?.({
                  type: 'demo',
                  subject: 'Live Mentor Session RSVP',
                })
              }
              className="mt-5 w-full py-2.5 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Reserve Seat
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-brand-dark text-xs font-semibold uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              Study Handbooks
            </div>
            <ul className="mt-3 space-y-2.5">
              {HANDBOOKS.map((book) => (
                <li
                  key={book.id}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-brand-soft/60 border border-brand-border/70"
                >
                  <div>
                    <p className="text-xs font-semibold text-obsidian">{book.title}</p>
                    <p className="text-[11px] text-neutral-500">{book.pages}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => openModal?.({ type: 'brochure', brochureKind: book.kind })}
                    className="text-xs font-semibold text-brand-dark hover:text-obsidian shrink-0 cursor-pointer"
                  >
                    Open
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-neutral-200 p-6 shadow-xs">
            <div className="flex items-center gap-2 text-brand-dark text-xs font-semibold uppercase tracking-wider">
              <Award className="w-4 h-4" />
              Overall Progress
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-extrabold text-obsidian">{stats.pct}%</span>
              <span className="text-xs text-neutral-500">
                ({stats.completed} of {stats.total} lessons complete)
              </span>
            </div>
            <div className="mt-3 h-2.5 w-full bg-neutral-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all duration-300"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
            <Link
              to="/verify.html"
              className="mt-4 inline-block text-xs font-semibold text-brand-dark hover:text-obsidian"
            >
              Open Certificate Registry →
            </Link>
          </div>
        </section>

        {session?.role === 'admin' && (
          <section className="bg-brand-soft border border-brand-border rounded-2xl p-5 flex items-start gap-3">
            <Shield className="w-5 h-5 text-brand-dark shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-bold text-obsidian">Admin Panel (RBAC Active)</h2>
              <p className="text-xs text-neutral-700 mt-1">
                Elevated access granted for <strong>{session.email}</strong>. You can audit active
                cohorts, review issued certificate hashes, and manage portal modules.
              </p>
            </div>
          </section>
        )}

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-obsidian">Training Modules</h2>
          <div className="space-y-3">
            {modules.map((mod) => {
              const isOpen = expandedId === mod.id;
              const modDone = mod.lessons.filter((l) => l.completed).length;
              return (
                <div
                  key={mod.id}
                  className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : mod.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                        <span className="font-semibold text-brand-dark">{mod.moduleCode}</span>
                        <span>•</span>
                        <span>{mod.courseTitle}</span>
                        <span>•</span>
                        <span>Target: {mod.dueDate}</span>
                      </div>
                      <h3 className="text-base font-bold text-obsidian mt-0.5">{mod.title}</h3>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-xs font-semibold text-obsidian bg-brand-soft border border-brand-border px-2.5 py-1 rounded-full">
                        {modDone}/{mod.lessons.length}
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-neutral-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-neutral-400" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <ul className="border-t border-neutral-100 divide-y divide-neutral-100">
                      {mod.lessons.map((lesson) => (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            onClick={() => toggleLesson(mod.id, lesson.id)}
                            className="w-full px-6 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-neutral-50 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-3">
                              {lesson.completed ? (
                                <CheckSquare className="w-5 h-5 text-brand shrink-0" />
                              ) : (
                                <Square className="w-5 h-5 text-neutral-300 shrink-0" />
                              )}
                              <span
                                className={`text-sm font-medium ${
                                  lesson.completed
                                    ? 'text-neutral-400 line-through'
                                    : 'text-neutral-800'
                                }`}
                              >
                                {lesson.title}
                              </span>
                            </div>
                            <span className="text-xs text-neutral-400 shrink-0">
                              {lesson.duration}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold text-obsidian">Earned Credentials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {earnedCertificates.map((cert) => (
              <div
                key={cert.ref}
                className="bg-white rounded-2xl border border-neutral-200 p-5 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-brand-dark bg-brand-soft border border-brand-border px-2.5 py-0.5 rounded-full">
                    {cert.ref}
                  </span>
                  <h3 className="text-sm font-bold text-obsidian mt-3">{cert.course}</h3>
                  <p className="text-xs text-neutral-600 mt-1">
                    {cert.studentName} · {cert.issueDate}
                  </p>
                </div>
                <Link
                  to={`/verify.html?ref=${encodeURIComponent(cert.ref)}`}
                  className="mt-4 inline-flex items-center text-xs font-semibold text-brand-dark hover:text-obsidian"
                >
                  Verify Credential →
                </Link>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
