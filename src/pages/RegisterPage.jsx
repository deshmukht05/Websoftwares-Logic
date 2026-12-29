import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Breadcrumb from '../components/common/Breadcrumb';

export default function RegisterPage({ showToast }) {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = register(form);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setError('');
    showToast?.('Account created! Redirecting to your portal.', 'success');
    navigate('/portal', { replace: true });
  };

  return (
    <div className="bg-neutral-100 min-h-[80vh] px-4 py-12 ws-animate-fade">
      <div className="max-w-md mx-auto">
        <Breadcrumb items={[{ label: 'Create Account' }]} className="mb-6" />

        <div className="bg-white rounded-2xl border border-neutral-300/90 border-t-4 border-t-brand shadow-lg shadow-black/[0.08] p-8">
          <div className="w-12 h-12 rounded-xl bg-obsidian text-white flex items-center justify-center shadow-sm mb-5">
            <UserPlus className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold text-obsidian">
            Create your <span className="font-display text-highlight">Account</span>
          </h1>
          <p className="text-sm text-neutral-700 mt-1.5 leading-relaxed">
            Register as a learner or client to track training progress and project milestones.
          </p>

          {error && (
            <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-bold text-obsidian mb-1.5">Full Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Aarav Deshmukh"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-obsidian mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-obsidian mb-1.5">Password</label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Minimum 6 characters"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 bg-neutral-50/70 text-sm text-obsidian placeholder:text-neutral-500 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-obsidian mb-1.5">Account Type</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 text-sm font-medium text-obsidian bg-neutral-50/70 focus:bg-white focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              >
                <option value="student">Student / Learner</option>
                <option value="client">Business Client</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-obsidian hover:bg-brand text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="mt-6 pt-5 border-t border-neutral-200 text-center text-xs font-medium text-neutral-600">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-brand hover:text-brand-dark">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
