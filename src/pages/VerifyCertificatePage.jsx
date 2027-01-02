import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertCircle,
  Copy,
  Printer,
  Award,
  ArrowRight,
} from 'lucide-react';
import certificatesData from '../api/certificates.json';
import Breadcrumb from '../components/common/Breadcrumb';
import HeroBackdrop from '../components/common/HeroBackdrop';
import heroVerifyBg from '../assets/hero-verify-bg.jpg';

const SAMPLE_IDS = Object.keys(certificatesData);

export default function VerifyCertificatePage({ showToast }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialRef = searchParams.get('ref') || '';
  const [inputRef, setInputRef] = useState(initialRef);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const verifyCert = useCallback((rawId) => {
    const clean = (rawId || '').trim().toUpperCase();
    if (!clean) {
      setResult(null);
      setError('Please enter a Certificate ID (e.g., WS-2026-CPP-1042).');
      return;
    }
    const found = certificatesData[clean];
    if (found) {
      setResult(found);
      setError('');
    } else {
      setResult(null);
      setError(
        `No active credential matched "${clean}". Check the ID printed on the certificate and try again.`
      );
    }
  }, []);

  useEffect(() => {
    if (initialRef) {
      setInputRef(initialRef);
      verifyCert(initialRef);
    }
  }, [initialRef, verifyCert]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const clean = inputRef.trim().toUpperCase();
    if (clean) {
      setSearchParams({ ref: clean });
    }
    verifyCert(clean);
  };

  const handleSampleClick = (id) => {
    setInputRef(id);
    setSearchParams({ ref: id });
    verifyCert(id);
  };

  const handleCopyQrLink = () => {
    if (!result) return;
    const url = `${window.location.origin}/verify.html?ref=${encodeURIComponent(result.ref)}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(
        () => showToast?.('Verification link copied to clipboard.', 'success'),
        () => showToast?.('Copy failed — please copy the URL from your address bar.', 'error')
      );
    } else {
      showToast?.(`Verification URL ready: ${url}`, 'success');
    }
  };

  return (
    <div className="bg-neutral-50 min-h-[80vh] ws-animate-fade">
      {/* Twilight Verification Studio Hero Header with Balanced Scrim & Staggered Fade-In */}
      <section className="relative ws-hero-bg text-white border-b border-white/10 pt-10 pb-14 overflow-hidden">
        <HeroBackdrop image={heroVerifyBg} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb dark items={[{ label: 'Verify Certificate' }]} className="mb-7" />

          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div
                style={{ '--delay': '60ms' }}
                className="ws-hero-stagger inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian/55 backdrop-blur-md text-neutral-100 text-xs font-semibold border border-white/20"
              >
                <ShieldCheck className="w-4 h-4 text-brand-light" />
                <span>QR &amp; Hash-Backed Registry</span>
              </div>
              <h1
                style={{ '--delay': '150ms' }}
                className="ws-hero-stagger text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-[0_2px_16px_rgba(8,2,18,0.45)]"
              >
                Verify a{' '}
                <span className="font-display text-brand-light font-bold">Web Solutions</span>{' '}
                Certificate
              </h1>
              <p
                style={{ '--delay': '240ms' }}
                className="ws-hero-stagger text-neutral-200 text-sm sm:text-base leading-relaxed max-w-xl"
              >
                Confirm course completion, capstone project details, and active status using the
                unique credential ID printed on any Web Solutions graduate certificate.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div
                style={{ '--delay': '220ms' }}
                className="ws-hero-stagger ws-glass-card rounded-2xl text-white p-6 sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-light mb-3">
                  Instant Credential Lookup
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={inputRef}
                      onChange={(e) => setInputRef(e.target.value)}
                      placeholder="Enter Certificate ID (e.g. WS-2026-CPP-1042)"
                      aria-label="Certificate Reference ID"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-obsidian placeholder-neutral-400 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand"
                    />
                  </div>
                  <button
                    type="submit"
                    className="ws-btn-press px-6 py-3 rounded-xl bg-brand hover:bg-brand-dark text-white font-semibold text-sm cursor-pointer shrink-0"
                  >
                    Verify ID
                  </button>
                </form>

                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-neutral-300">
                  <span>Try a sample ID:</span>
                  {SAMPLE_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleSampleClick(id)}
                      className="px-2.5 py-1 rounded-lg bg-white/12 hover:bg-brand/50 border border-white/15 text-neutral-100 font-mono transition-colors cursor-pointer"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="p-5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-800">
            <AlertCircle className="w-5 h-5 mt-0.5 shrink-0 text-rose-600" />
            <div>
              <h2 className="font-semibold text-sm">Verification Failed</h2>
              <p className="text-sm mt-1 text-rose-700">{error}</p>
            </div>
          </div>
        )}

        {result && (
          <article className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
            <div className="bg-obsidian text-white px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b-2 border-brand">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-brand-light" />
                <span className="font-semibold text-sm">{result.status}</span>
              </div>
              <span className="font-mono text-xs bg-white/10 text-brand-light px-3 py-1 rounded-full border border-white/15">
                {result.ref}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-soft text-brand border border-brand-border flex items-center justify-center shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                    Awarded To
                  </p>
                  <h2 className="text-2xl font-bold text-obsidian mt-0.5">{result.studentName}</h2>
                  <p className="text-sm font-medium text-brand mt-1">{result.course}</p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-100 text-sm">
                <div className="p-3.5 rounded-xl bg-neutral-50">
                  <dt className="text-xs text-neutral-500 font-medium">Issue Date</dt>
                  <dd className="font-semibold text-obsidian mt-0.5">{result.issueDate}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-50">
                  <dt className="text-xs text-neutral-500 font-medium">Assessment Grade</dt>
                  <dd className="font-semibold text-obsidian mt-0.5">{result.grade}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-50 sm:col-span-2">
                  <dt className="text-xs text-neutral-500 font-medium">Capstone Project</dt>
                  <dd className="font-semibold text-obsidian mt-0.5">{result.project}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-50">
                  <dt className="text-xs text-neutral-500 font-medium">Lead Instructor</dt>
                  <dd className="font-semibold text-obsidian mt-0.5">{result.instructor}</dd>
                </div>
                <div className="p-3.5 rounded-xl bg-neutral-50">
                  <dt className="text-xs text-neutral-500 font-medium">Integrity Fingerprint</dt>
                  <dd className="font-mono text-xs text-neutral-700 mt-1 break-all">{result.hash}</dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-100 print:hidden">
                <button
                  type="button"
                  onClick={handleCopyQrLink}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Copy className="w-4 h-4" />
                  Copy QR Link
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-300 hover:bg-neutral-50 text-obsidian text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print Verification
                </button>
              </div>
            </div>
          </article>
        )}

        {!result && !error && (
          <div className="bg-white rounded-2xl border border-dashed border-brand-border p-8 text-center">
            <ShieldCheck className="w-10 h-10 text-brand mx-auto mb-3" />
            <h2 className="text-base font-semibold text-obsidian">Ready to verify a credential</h2>
            <p className="text-sm text-neutral-600 mt-1 max-w-md mx-auto">
              Every graduate certificate from Web Solutions includes a unique ID printed below the
              QR code. Enter it above or click one of the verified sample IDs.
            </p>
            <Link
              to="/courses"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:text-brand-dark"
            >
              Explore Live Courses
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
