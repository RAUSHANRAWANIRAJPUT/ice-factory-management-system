'use client';

import { useEffect, useState } from 'react';
import { ArrowRight, Lock, Mail, Snowflake, UserRound } from 'lucide-react';
import { apiRequest } from '../lib/api';

export default function AuthPanel({ onAuthenticated, initialError = '' }) {
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(initialError);
  const [loading, setLoading] = useState(false);
  const isSignup = mode === 'signup';

  useEffect(() => {
    setErrorMessage(initialError);
  }, [initialError]);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const { user } = await apiRequest(`/auth/${isSignup ? 'signup' : 'signin'}`, {
        method: 'POST',
        body: JSON.stringify(isSignup ? { name, email, password } : { email, password }),
      });
      onAuthenticated(user, mode);
    } catch (error) {
      setErrorMessage(error.message || 'Unable to authenticate. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function changeMode(nextMode) {
    setMode(nextMode);
    setErrorMessage('');
  }

  return (
    <main className="grid min-h-screen lg:grid-cols-[1.05fr_.95fr]">
      <section className="relative hidden overflow-hidden bg-[#002B57] px-14 py-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="relative flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10">
            <Snowflake size={25} />
          </span>
          <div>
            <div className="font-bold tracking-tight">Frostline</div>
            <div className="text-xs text-sky-200">FACTORY OPERATIONS</div>
          </div>
        </div>
        <div className="relative max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-sky-100">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Built for the pace of production
          </div>
          <h1 className="text-5xl font-semibold leading-[1.13] tracking-tight">
            A clearer view of your ice business.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-sky-100/75">
            Production, cold storage, orders, and dispatch — connected in one calm, reliable workspace.
          </p>
        </div>
        <p className="relative text-xs text-sky-100/50">© 2026 Frostline Factory Systems</p>
      </section>

      <section className="flex min-h-screen items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#002B57] text-white">
              <Snowflake size={24} />
            </span>
            <div>
              <div className="font-bold text-[#002B57]">Frostline</div>
              <div className="text-xs text-slate-500">FACTORY OPERATIONS</div>
            </div>
          </div>

          <p className="text-sm font-semibold text-sky-700">
            {isSignup ? 'CREATE YOUR ACCOUNT' : 'WELCOME BACK'}
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            {isSignup ? 'Join your workspace' : 'Sign in to your workspace'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {isSignup ? 'Create an account to access factory operations.' : 'Use your factory account to continue.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            {isSignup && (
              <label className="grid gap-1.5 text-sm font-medium text-slate-700">
                Name
                <span className="relative">
                  <UserRound className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </span>
              </label>
            )}

            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Email address
              <span className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </span>
            </label>

            <label className="grid gap-1.5 text-sm font-medium text-slate-700">
              Password
              <span className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-3 text-sm text-slate-800 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
                  type="password"
                  autoComplete={isSignup ? 'new-password' : 'current-password'}
                  minLength={8}
                  maxLength={72}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
              </span>
            </label>

            {errorMessage && (
              <p role="alert" className="text-sm text-red-600">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#002B57] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#073b70] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'}
              {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            {isSignup ? 'Already have an account?' : 'New to the workspace?'}{' '}
            <button
              type="button"
              onClick={() => changeMode(isSignup ? 'signin' : 'signup')}
              className="font-semibold text-sky-700 hover:text-sky-900"
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </button>
          </p>
        </div>
      </section>
    </main>
  );
}
