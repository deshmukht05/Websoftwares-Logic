import React, { useState, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Code2,
  ArrowRight,
  Lock,
  Unlock,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react';
import navData from '../../api/navigation.json';
import courseMegaMenu from '../../api/courseMegaMenu.json';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false);
  const closeTimerRef = useRef(null);
  const { isAuthenticated } = useAuth();

  const openCoursesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setCoursesMenuOpen(true);
  };

  const scheduleCloseCoursesMenu = () => {
    closeTimerRef.current = setTimeout(() => {
      setCoursesMenuOpen(false);
    }, 120);
  };

  const closeImmediately = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setCoursesMenuOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-border/80"
      onMouseLeave={scheduleCloseCoursesMenu}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          <Link
            to="/"
            onClick={closeImmediately}
            className="flex items-center gap-2.5 group"
            aria-label="Web Solutions Home"
          >
            <div className="w-9 h-9 rounded-xl bg-obsidian text-white flex items-center justify-center shadow-xs group-hover:bg-brand transition-colors">
              <Code2 className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="block text-[15px] font-bold tracking-tight text-obsidian">
                Web Solutions
              </span>
              <span className="block text-[11px] font-medium text-neutral-500">
                EdTech &amp; Software Studio
              </span>
            </div>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
            {navData.navItems.map((item) => {
              const isCourses = item.id === 'courses';
              if (isCourses) {
                return (
                  <div
                    key={item.id}
                    className="relative"
                    onMouseEnter={openCoursesMenu}
                    onMouseLeave={scheduleCloseCoursesMenu}
                  >
                    <NavLink
                      to={item.path}
                      onFocus={openCoursesMenu}
                      onClick={closeImmediately}
                      aria-haspopup="true"
                      aria-expanded={coursesMenuOpen}
                      className={({ isActive }) =>
                        `inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                          isActive || coursesMenuOpen
                            ? 'bg-secondary-soft text-secondary-dark'
                            : 'text-neutral-600 hover:text-obsidian hover:bg-brand-soft'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          coursesMenuOpen ? 'rotate-180 text-secondary-dark' : 'text-neutral-400'
                        }`}
                      />
                    </NavLink>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/'}
                  onMouseEnter={closeImmediately}
                  className={({ isActive }) =>
                    `px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-secondary-soft text-secondary-dark'
                        : 'text-neutral-600 hover:text-obsidian hover:bg-brand-soft'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <Link
              to={isAuthenticated ? '/portal' : '/login'}
              onClick={closeImmediately}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold border transition-all ${
                isAuthenticated
                  ? 'bg-secondary-soft text-secondary-dark border-secondary-border hover:bg-secondary/15'
                  : 'text-neutral-700 border-neutral-300 hover:border-secondary hover:text-secondary-dark'
              }`}
            >
              {isAuthenticated ? (
                <>
                  <Unlock className="w-4 h-4" />
                  <span>Client Portal</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-neutral-500" />
                  <span>Portal Login</span>
                </>
              )}
            </Link>

            <Link
              to="/courses"
              onClick={closeImmediately}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-brand hover:bg-brand-dark transition-colors"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg text-neutral-700 hover:bg-brand-soft"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Desktop 4-Column Dark Courses Mega Menu (No Red — Primary #D0A477 & Secondary #739690) */}
      {coursesMenuOpen && (
        <div
          className="hidden lg:block absolute left-0 right-0 top-full pt-2 px-4 sm:px-6 lg:px-8"
          onMouseEnter={openCoursesMenu}
          onMouseLeave={scheduleCloseCoursesMenu}
        >
          <div className="max-w-7xl mx-auto rounded-2xl bg-obsidian text-white border border-brand/30 shadow-2xl shadow-black/50 overflow-hidden ws-animate-fade">
            <div className="grid grid-cols-4 divide-x divide-white/10 px-6 py-7">
              {courseMegaMenu.columns.map((col) => (
                <div key={col.id} className="px-6 first:pl-2 last:pr-2 flex flex-col">
                  <h3 className="text-[13px] font-semibold tracking-tight text-brand mb-4">
                    {col.title}
                  </h3>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.path}
                          onClick={closeImmediately}
                          className="block text-[13px] leading-snug text-neutral-300 hover:text-white transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>

                  {col.tags && col.tags.length > 0 && (
                    <div className="mt-7">
                      <h4 className="text-[13px] font-semibold tracking-tight text-white mb-3">
                        {col.tagsTitle}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {col.tags.map((tag) => (
                          <Link
                            key={tag.label}
                            to={tag.path}
                            onClick={closeImmediately}
                            className="px-2.5 py-1 rounded-full text-[12px] font-medium text-neutral-200 border border-white/20 hover:border-secondary hover:bg-secondary/20 hover:text-white transition-colors"
                          >
                            {tag.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 bg-[#050507] px-8 py-4 flex items-center gap-7">
              {courseMegaMenu.footerLinks.map((footerLink) => (
                <Link
                  key={footerLink.label}
                  to={footerLink.path}
                  onClick={closeImmediately}
                  className="group inline-flex items-center gap-1.5 text-[13px] font-semibold text-white hover:text-brand transition-colors"
                >
                  <span>{footerLink.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2 ws-animate-fade max-h-[82vh] overflow-y-auto">
          {navData.navItems.map((item) => {
            if (item.id === 'courses') {
              return (
                <div key={item.id} className="rounded-xl border border-neutral-200 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileCoursesOpen((v) => !v)}
                    className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-brand-soft"
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-500 transition-transform ${
                        mobileCoursesOpen ? 'rotate-180 text-secondary-dark' : ''
                      }`}
                    />
                  </button>
                  {mobileCoursesOpen && (
                    <div className="bg-obsidian text-white px-4 py-4 space-y-5">
                      {courseMegaMenu.columns.map((col) => (
                        <div key={col.id}>
                          <h4 className="text-xs font-semibold text-brand mb-2">{col.title}</h4>
                          <div className="grid grid-cols-1 gap-y-1.5">
                            {col.links.map((link) => (
                              <Link
                                key={link.label}
                                to={link.path}
                                onClick={() => {
                                  setMobileOpen(false);
                                  setMobileCoursesOpen(false);
                                }}
                                className="text-xs text-neutral-300 hover:text-white"
                              >
                                {link.label}
                              </Link>
                            ))}
                          </div>
                          {col.tags && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {col.tags.map((tag) => (
                                <Link
                                  key={tag.label}
                                  to={tag.path}
                                  onClick={() => {
                                    setMobileOpen(false);
                                    setMobileCoursesOpen(false);
                                  }}
                                  className="px-2.5 py-0.5 rounded-full text-[11px] border border-white/20 text-neutral-200"
                                >
                                  {tag.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                      <div className="pt-3 border-t border-white/10 flex flex-wrap gap-4">
                        {courseMegaMenu.footerLinks.map((fl) => (
                          <Link
                            key={fl.label}
                            to={fl.path}
                            onClick={() => {
                              setMobileOpen(false);
                              setMobileCoursesOpen(false);
                            }}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-brand"
                          >
                            <span>{fl.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                    isActive
                      ? 'bg-secondary-soft text-secondary-dark'
                      : 'text-neutral-700 hover:bg-brand-soft'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}

          <div className="pt-2 border-t border-neutral-200 flex flex-col gap-2">
            <Link
              to={isAuthenticated ? '/portal' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold border border-neutral-300 text-neutral-800"
            >
              {isAuthenticated ? (
                <Unlock className="w-4 h-4 text-secondary-dark" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              <span>{isAuthenticated ? 'Open Client Portal' : 'Portal Login'}</span>
            </Link>
            <Link
              to="/courses"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-brand hover:bg-brand-dark"
            >
              <span>Explore Courses</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
