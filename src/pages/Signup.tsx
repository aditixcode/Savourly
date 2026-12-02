import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Info, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from '../components/BrandLogo';

export function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const res = signup({ name, email, phone, password });
    if (!res.ok) {
      setError(res.error ?? 'Could not create account.');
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
          Create your Savourly account
        </h1>
        <p className="mt-1 text-center text-sm text-[#596154]">
          Save delivery addresses and unlock quick reorders
        </p>

        <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[#A8C686] bg-[#E8EDE5] p-3.5 text-xs text-[#252923]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174C3C]" />
          <span>
            <strong>Demo Mode:</strong> Registration saves locally in your browser&apos;s LocalStorage for demonstration purposes.
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#596154]">
              Full Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Priya Nair"
              className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3.5 py-2.5 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#596154]">
              Email Address *
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="priya@example.in"
              className="mt-1 w-full rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3.5 py-2.5 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-[#596154]">
              Phone Number *
            </label>
            <div className="mt-1 flex items-center rounded-xl border border-[#DCE3D8] bg-[#F7F5EB]/50 px-3 focus-within:border-[#174C3C]">
              <span className="text-xs font-bold text-[#596154]">+91</span>
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="9876543210"
                className="w-full bg-transparent px-2 py-2.5 text-sm text-[#252923] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#596154]">
              Password *
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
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
            <span>Create Account</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#596154]">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-[#174C3C] hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </main>
  );
}
