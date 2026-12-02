import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Info, Sparkles, ArrowRight, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from '../components/BrandLogo';

export function Login() {
  const { user, login, loginDemo, logout } = useAuth();
  const navigate = useNavigate();

  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) {
    return (
      <main className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-7 text-center shadow-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#174C3C] text-xl font-bold text-[#E6B88A]">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[#252923]">
            Signed in as {user.name}
          </h1>
          <p className="mt-1 text-sm text-[#596154]">{user.email}</p>
          <p className="text-xs text-[#596154]">+91 {user.phone}</p>

          <div className="mt-6 flex flex-col gap-2.5">
            <Link
              to="/orders"
              className="rounded-xl bg-[#174C3C] py-3 text-sm font-bold text-white hover:bg-[#103A2D]"
            >
              View My Orders
            </Link>
            <Link
              to="/explore"
              className="rounded-xl border border-[#DCE3D8] bg-[#F7F5EB] py-3 text-sm font-bold text-[#252923] hover:border-[#174C3C]"
            >
              Explore Restaurants
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!emailOrPhone.trim()) {
      setError('Enter your email address or 10-digit phone number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    const res = login(emailOrPhone, password);
    if (!res.ok) {
      setError(res.error ?? 'Could not sign in.');
      return;
    }
    navigate('/');
  };

  return (
    <main className="mx-auto max-w-md px-4 py-12 sm:py-16">
      <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card sm:p-8">
        <div className="flex justify-center">
          <BrandLogo size="lg" />
        </div>

        <h1 className="mt-5 text-center font-display text-2xl font-bold text-[#252923]">
          Welcome back
        </h1>
        <p className="mt-1 text-center text-sm text-[#596154]">
          Sign in to access saved addresses and live order tracking
        </p>

        {/* Demo Auth Notice */}
        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#A8C686] bg-[#E8EDE5] p-3.5 text-xs text-[#252923]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174C3C]" />
          <span>
            <strong>Demo Authentication:</strong> User accounts and sessions are simulated locally via browser LocalStorage (no real backend).
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#596154]">
              Email or Phone Number
            </label>
            <input
              type="text"
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="aarav@savourly.in or 9876543210"
              className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3.5 py-2.5 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#596154]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (min. 6 chars)"
              className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3.5 py-2.5 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
            />
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174C3C] py-3 text-sm font-bold text-white shadow-float transition-colors duration-200 hover:bg-[#103A2D]"
          >
            <span>Login</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => {
              loginDemo();
              navigate('/');
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE3D8] bg-[#F7F5EB] py-2.5 text-xs font-bold text-[#174C3C] transition-colors duration-200 hover:border-[#174C3C] hover:bg-[#E8EDE5]"
          >
            <Sparkles className="h-4 w-4 text-[#174C3C]" />
            Quick Sign In with Demo Account (Aarav)
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-[#596154]">
          New to Savourly?{' '}
          <Link to="/signup" className="font-bold text-[#174C3C] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}
