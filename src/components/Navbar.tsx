import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  ShoppingBag,
  User,
  ChevronDown,
  Menu,
  X,
  LogOut,
  Package,
  Heart,
  TicketPercent,
  Copy,
  Check,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { OFFERS } from '../data/offers';
import { BrandLogo } from './BrandLogo';
import { LocationSelector } from './LocationSelector';
import { SearchBar } from './SearchBar';

export function Navbar() {
  const { totalItems, items, applyCoupon } = useCart();
  const { user, logout, favorites } = useAuth();
  const { showToast } = useToast();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [offersModalOpen, setOffersModalOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileOpen(false);
    setProfileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleCouponAction = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => undefined);
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 1800);

    if (items.length > 0) {
      const res = applyCoupon(code);
      if (!res.ok) {
        showToast({ type: 'info', title: `Copied ${code}`, description: res.message });
      }
    } else {
      showToast({
        type: 'success',
        title: `Coupon ${code} copied`,
        description: 'Apply it once you add dishes to your cart.',
      });
    }
  };

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 text-sm font-semibold transition-colors duration-200 ${
      isActive
        ? 'text-[#174C3C] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#174C3C]'
        : 'text-[#252923]/80 hover:text-[#174C3C]'
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#DCE3D8]/40 bg-[#F7F5EB]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8">
          {/* Left: Brand Logo + Location Selector */}
          <div className="flex items-center gap-3 sm:gap-5">
            <BrandLogo />
            <LocationSelector />
          </div>

          {/* Center: Clean Editorial Navigation */}
          <nav className="hidden items-center gap-6 lg:flex lg:gap-8" aria-label="Primary navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/explore" className={navLinkClass}>
              Explore
            </NavLink>
            <NavLink to="/stories" className={navLinkClass}>
              The Savour Edit
            </NavLink>
            <button
              type="button"
              onClick={() => setOffersModalOpen(true)}
              className="py-1 text-sm font-semibold text-[#252923]/80 transition-colors duration-200 hover:text-[#174C3C]"
            >
              Offers
            </button>
          </nav>

          {/* Right: Search, Cart, Profile / Login */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3D8]/90 bg-white/90 text-[#252923] shadow-sm transition-colors duration-200 hover:border-[#174C3C] hover:text-[#174C3C]"
              aria-label="Search food and restaurants"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              to="/cart"
              className="relative flex h-10 items-center gap-2 rounded-full border border-[#DCE3D8]/90 bg-white/90 px-4 text-sm font-semibold text-[#252923] shadow-sm transition-colors duration-200 hover:border-[#174C3C] hover:text-[#174C3C]"
              aria-label={`Shopping cart with ${totalItems} items`}
            >
              <ShoppingBag className="h-4 w-4 text-[#174C3C]" />
              <span className="hidden sm:inline">Cart</span>
              {totalItems > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#174C3C] px-1.5 text-[11px] font-bold text-white">
                  {totalItems}
                </span>
              )}
            </Link>

            {user ? (
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((v) => !v)}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#174C3C] px-4 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#103A2D]"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#A8C686] text-xs font-bold text-[#174C3C]">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                  <span className="max-w-[90px] truncate">{user.name.split(' ')[0]}</span>
                  <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                </button>

                <AnimatePresence>
                  {profileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-2 w-64 rounded-2xl border border-[#DCE3D8] bg-white p-2 shadow-card-hover"
                    >
                      <div className="border-b border-[#DCE3D8] px-3 py-2.5">
                        <p className="text-sm font-bold text-[#252923]">{user.name}</p>
                        <p className="truncate text-xs text-[#596154]">{user.email}</p>
                      </div>
                      <Link
                        to="/profile"
                        className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#252923] hover:bg-[#E8EDE5]"
                      >
                        <User className="h-4 w-4 text-[#174C3C]" />
                        My Profile
                      </Link>
                      <Link
                        to="/orders"
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-[#252923] hover:bg-[#E8EDE5]"
                      >
                        <Package className="h-4 w-4 text-[#174C3C]" />
                        My Orders
                      </Link>
                      <Link
                        to="/explore?saved=true"
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#252923] hover:bg-[#E8EDE5]"
                      >
                        <span className="flex items-center gap-2.5">
                          <Heart className="h-4 w-4 text-rose-600" />
                          Favourites
                        </span>
                        <span className="text-xs font-bold text-[#596154]">
                          {favorites.length}
                        </span>
                      </Link>
                      <button
                        type="button"
                        onClick={logout}
                        className="mt-1 flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-rose-700 hover:bg-rose-50"
                      >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/profile"
                className="hidden h-10 items-center gap-1.5 rounded-full bg-[#174C3C] px-4 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#103A2D] sm:inline-flex"
              >
                <User className="h-4 w-4" />
                <span>Profile</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCE3D8] bg-white text-[#252923] lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[#DCE3D8] bg-white lg:hidden"
            >
              <div className="space-y-2 px-4 py-4">
                <LocationSelector compact onSelect={() => setMobileOpen(false)} />

                <div className="flex flex-col gap-1 pt-1">
                  <NavLink to="/" end className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#252923] hover:bg-[#E8EDE5]">
                    Home
                  </NavLink>
                  <NavLink to="/explore" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#252923] hover:bg-[#E8EDE5]">
                    Explore
                  </NavLink>
                  <NavLink to="/cravematch" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#252923] hover:bg-[#E8EDE5]">
                    CraveCompass
                  </NavLink>
                  <NavLink to="/stories" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#252923] hover:bg-[#E8EDE5]">
                    The Savour Edit
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      setOffersModalOpen(true);
                    }}
                    className="rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-[#252923] hover:bg-[#E8EDE5]"
                  >
                    Offers
                  </button>
                  <NavLink to="/profile" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#252923] hover:bg-[#E8EDE5]">
                    Profile
                  </NavLink>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Overlay Modal */}
      <AnimatePresence>
        {searchModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#252923]/45 p-4 pt-20 backdrop-blur-sm"
            onClick={() => setSearchModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[20px] border border-[#DCE3D8] bg-[#F7F5EB] p-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <p className="text-sm font-bold text-[#252923]">
                  Search dishes, cuisines &amp; restaurants
                </p>
                <button
                  type="button"
                  onClick={() => setSearchModalOpen(false)}
                  className="rounded-lg p-1 text-[#596154] hover:bg-[#E8EDE5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <SearchBar
                onSearchSubmit={(q) => {
                  setSearchModalOpen(false);
                  navigate(q ? `/explore?q=${encodeURIComponent(q)}` : '/explore');
                }}
              />
              <div className="mt-4 flex flex-wrap gap-2">
                {['Biryani', 'Masala Dosa', 'Pizza', 'Butter Chicken', 'Healthy', 'Desserts'].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setSearchModalOpen(false);
                        navigate(`/explore?q=${encodeURIComponent(tag)}`);
                      }}
                      className="rounded-full border border-[#DCE3D8] bg-white px-3 py-1 text-xs font-medium text-[#252923] transition-colors hover:border-[#174C3C] hover:bg-[#E8EDE5] hover:text-[#174C3C]"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Curated Offers Modal */}
      <AnimatePresence>
        {offersModalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252923]/50 p-4 backdrop-blur-sm"
            onClick={() => setOffersModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-[20px] border border-[#DCE3D8] bg-[#F7F5EB] p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Curated Savourly Offers"
            >
              <div className="flex items-center justify-between border-b border-[#DCE3D8] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#174C3C] text-[#E6B88A]">
                    <TicketPercent className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="type-card text-[20px] text-[#252923]">
                      Curated Savourly Offers
                    </h3>
                    <p className="text-xs text-[#596154]">
                      Tap a coupon code to copy or apply to your cart
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setOffersModalOpen(false)}
                  className="rounded-xl p-1.5 text-[#596154] hover:bg-[#E8EDE5] hover:text-[#174C3C]"
                  aria-label="Close offers"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {OFFERS.map((offer) => {
                  const copied = copiedCode === offer.code;
                  return (
                    <div
                      key={offer.code}
                      className="flex flex-col justify-between rounded-2xl border border-[#DCE3D8] bg-white p-4"
                    >
                      <div>
                        <span className="inline-block rounded-lg bg-[#E6B88A] px-2 py-0.5 text-[11px] font-bold text-[#252923]">
                          {offer.tag}
                        </span>
                        <h4 className="mt-2.5 type-card text-[19px] text-[#252923]">
                          {offer.title}
                        </h4>
                        <p className="mt-1 text-xs text-[#596154]">{offer.description}</p>
                      </div>
                      <div className="mt-4 flex items-center justify-between border-t border-dashed border-[#DCE3D8] pt-3">
                        <span className="font-mono text-sm font-bold text-[#174C3C]">
                          {offer.code}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCouponAction(offer.code)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#174C3C] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#103A2D]"
                        >
                          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                          {copied ? 'Copied' : items.length > 0 ? 'Apply' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
