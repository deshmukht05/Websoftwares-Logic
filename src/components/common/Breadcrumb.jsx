import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ items = [], dark = false, className = '' }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${
        dark ? 'text-neutral-400' : 'text-neutral-500'
      } ${className}`}
    >
      <Link
        to="/"
        className={`transition-colors ${dark ? 'hover:text-white' : 'hover:text-obsidian'}`}
      >
        Home
      </Link>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight
              className={`w-3.5 h-3.5 shrink-0 ${dark ? 'text-neutral-600' : 'text-neutral-400'}`}
            />
            {item.path && !isLast ? (
              <Link
                to={item.path}
                className={`transition-colors ${
                  dark ? 'hover:text-white' : 'hover:text-obsidian'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <span className={`font-semibold ${dark ? 'text-brand-light' : 'text-secondary-dark'}`}>
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
