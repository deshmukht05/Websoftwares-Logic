import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Breadcrumb from '../components/common/Breadcrumb';

export default function LoginPage({ showToast }) {
  const { login, authNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || '/portal';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = login({ email, password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError('');
    showToast?.('Signed in successfully. Welcome back!', 'success');
    navigate(destination, { replace: true });
  };

  return (
    <div className="bg-neutral-100 min-h-[80vh] px-4 py-12 ws-animate-fade">
      <div className="max-w-md mx-auto">
        <Breadcrumb items={[{ label: 'Sign In' }]} className="mb-6" />

        <div className="bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand shadow-lg shadow-black/[0.08] p-8">
          <div className="w-12 h-12 rounded-xl bg-obsidian text-white flex items-center justify-center shadow-sm mb-5">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-obsidian">
            Sign in to your <span className="font-display text-highlight">Portal</span>
          </h1>
          <p className="text-sm text-neutral-700 mt-1.5 leading-relaxed">
            Access your live course modules, handbooks, and earned certificates.
          </p>

          {authNotice && (
            <div className="mt-4 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
              <span>{authNotice}</span>
            </div>
          )}

          {error && (
            <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-obsidian mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-obsidian mb-1.5">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                autoComplete="current-password"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Sign In
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-6 pt-5 border-t border-neutral-200 text-center text-xs font-medium text-neutral-600">
            New to Web Solutions?{' '}
            <Link to="/register" className="font-bold text-brand hover:text-brand-dark">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
