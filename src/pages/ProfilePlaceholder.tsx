import { Link } from 'react-router-dom';
import { ArrowLeft, User, Package, Heart, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function ProfilePlaceholder() {
  const { user, favorites, orders, logout } = useAuth();

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-7 shadow-card sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EDE5] px-3 py-1 text-xs font-semibold text-[#174C3C]">
          <User className="h-3.5 w-3.5" />
          Savourly Profile
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#252923]">
          {user ? `Hello, ${user.name}` : 'Your Savourly Profile'}
        </h1>

        <p className="mt-2 text-sm text-[#596154]">
          {user
            ? `${user.email} • +91 ${user.phone} (Local demo session)`
            : 'Sign in with the local demo account to manage saved addresses, orders, and favourite kitchens.'}
        </p>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Link
            to="/orders"
            className="flex items-center justify-between rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB] p-4 transition-colors hover:border-[#174C3C]"
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold text-[#252923]">
              <Package className="h-4 w-4 text-[#174C3C]" />
              My Orders
            </span>
            <span className="text-xs font-bold text-[#174C3C]">{orders.length}</span>
          </Link>
          <Link
            to="/explore?saved=true"
            className="flex items-center justify-between rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB] p-4 transition-colors hover:border-[#174C3C]"
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold text-[#252923]">
              <Heart className="h-4 w-4 text-rose-600" />
              Saved Kitchens
            </span>
            <span className="text-xs font-bold text-[#174C3C]">{favorites.length}</span>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#103A2D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
          {user ? (
            <button
              type="button"
              onClick={logout}
              className="rounded-xl border border-rose-200 bg-rose-50 px-5 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-100"
            >
              Sign Out
            </button>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-[#174C3C]/30 bg-white px-5 py-3 text-sm font-semibold text-[#174C3C] hover:border-[#174C3C] hover:bg-[#E8EDE5]/60"
            >
              <LogIn className="h-4 w-4" />
              Sign In (Demo)
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}

