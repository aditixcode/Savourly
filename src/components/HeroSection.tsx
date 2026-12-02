import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { CakeSlice, Flame, Pizza, Utensils } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { FoodImage } from './FoodImage';

const CUISINE_SHORTCUTS = [
  { name: 'Biryani', Icon: Flame },
  { name: 'Pizza', Icon: Pizza },
  { name: 'South Indian', Icon: Utensils },
  { name: 'Desserts', Icon: CakeSlice },
] as const;

const EDITORIAL_CARDS = [
  {
    label: 'Local Gems',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
    to: '/explore',
  },
  {
    label: 'Signature Picks',
    image:
      'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    to: '/explore?category=Desserts',
  },
] as const;

const CHECKLIST_ITEMS = ['Discover', 'Order', 'Share', 'Savour'] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F7F5EB] pb-8 pt-6 sm:pb-12 sm:pt-10 lg:pb-14 lg:pt-10">
      {/* Subtle sunlit leaf shadows in top corners */}
      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="pointer-events-none absolute -left-10 -top-10 h-56 w-56 text-[#252923]/[0.045] blur-[2px] sm:h-72 sm:w-72"
        aria-hidden="true"
      >
        <path
          d="M18 12C54 48 92 78 148 96C106 112 72 94 36 62C54 106 76 146 112 184C68 170 36 138 14 96"
          fill="currentColor"
        />
      </svg>
      <svg
        viewBox="0 0 260 260"
        fill="none"
        className="pointer-events-none absolute -right-10 -top-8 h-56 w-56 text-[#252923]/[0.04] blur-[2px] sm:h-72 sm:w-72"
        aria-hidden="true"
      >
        <path
          d="M242 18C204 52 164 78 108 92C150 110 184 94 222 64C202 108 178 148 142 186C188 172 222 140 246 98"
          fill="currentColor"
        />
      </svg>

      {/* Subtle botanical watercolour silhouette along lower canvas corners */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-16 w-72 rounded-tr-[120px] bg-[#174C3C]/[0.12] blur-xl sm:h-20 sm:w-96"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-20 w-80 rounded-tl-[140px] bg-[#A8C686]/25 blur-xl sm:h-24 sm:w-[460px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Section — Typography, Pill Search & Cuisine Shortcuts */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 lg:col-span-5"
          >
            <div className="flex items-center gap-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#596154] sm:text-xs">
                GOOD FOOD, BETTER MOMENTS.
              </p>
              <span className="hidden h-[1px] w-14 bg-[#252923]/25 sm:inline-block" aria-hidden="true" />
            </div>

            <h1 className="mt-4 type-hero text-[50px] text-[#252923] sm:text-[66px] lg:text-[78px] xl:text-[84px]">
              <span className="block">Discover.</span>
              <span className="block">Crave.</span>
              <span className="relative inline-block italic text-[#174C3C]">
                Savour.
                {/* Curved hand-drawn botanical underline stroke */}
                <svg
                  viewBox="0 0 220 18"
                  fill="none"
                  className="mt-0.5 block h-3 w-full text-[#174C3C]/85"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 11C64 4 148 3 216 9"
                    stroke="currentColor"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[15px] leading-[1.6] text-[#596154] sm:text-[17px]">
              From everyday cravings to new culinary experiences — Savourly helps you find, choose and enjoy food your way.
            </p>

            {/* Prominent Pill Search Bar */}
            <div className="relative mt-7 max-w-lg">
              <SearchBar
                variant="pill"
                placeholder="What are you craving today?"
              />

              {/* Delicate dashed connector looping toward the dish */}
              <svg
                viewBox="0 0 130 90"
                fill="none"
                className="pointer-events-none absolute -right-24 -top-10 hidden h-24 w-32 text-[#252923]/30 xl:block"
                aria-hidden="true"
              >
                <path
                  d="M10 82C48 74 52 24 88 30C114 34 92 64 70 50C50 38 78 12 122 14"
                  stroke="currentColor"
                  strokeWidth="1.35"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Compact Cuisine Shortcuts */}
              <div className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                {CUISINE_SHORTCUTS.map(({ name, Icon }) => (
                  <Link
                    key={name}
                    to={`/explore?category=${encodeURIComponent(name)}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DCE3D8]/90 bg-[#E8EDE5]/90 px-3.5 py-1.5 text-xs font-semibold text-[#252923] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#174C3C] hover:bg-[#174C3C] hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5 opacity-80" />
                    <span>{name}</span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Section — Cinematic Circular Dish, Organic Green Backdrop, Polaroids & Checklist */}
          <div className="relative lg:col-span-7">
            <div className="relative mx-auto max-w-[600px] sm:py-8">
              {/* Organic Dark Forest Green backdrop shapes */}
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#174C3C] shadow-[0_24px_50px_-14px_rgba(23,76,60,0.45)] sm:h-[390px] sm:w-[390px] lg:h-[430px] lg:w-[430px]"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute right-6 top-2 hidden h-64 w-64 rounded-full bg-[#174C3C] sm:block lg:right-10 lg:h-72 lg:w-72"
                aria-hidden="true"
              />

              {/* Subtle botanical leaf sprigs around the dark green backdrop */}
              <motion.svg
                initial={prefersReducedMotion ? false : { opacity: 0, rotate: -6 }}
                animate={{ opacity: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                viewBox="0 0 90 90"
                fill="none"
                className="pointer-events-none absolute right-24 top-1 z-20 hidden h-16 w-16 sm:block lg:right-32"
                aria-hidden="true"
              >
                <path
                  d="M22 68C28 38 48 22 72 18C66 44 48 64 22 68Z"
                  fill="#5A8F49"
                />
                <path
                  d="M22 68C38 50 54 34 72 18"
                  stroke="#A8C686"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M14 48C14 28 28 14 46 14C42 34 30 46 14 48Z"
                  fill="#71A35B"
                />
              </motion.svg>

              {/* Handwritten "New Flavours" annotation & curved arrow (sm+) */}
              <div
                className="pointer-events-none absolute right-2 top-0 z-20 hidden flex-col items-end sm:flex lg:right-4"
                aria-hidden="true"
              >
                <span className="font-hand text-[22px] leading-none text-[#252923] -rotate-6">
                  New
                </span>
                <span className="font-hand text-[22px] leading-none text-[#252923] -rotate-3">
                  Flavours
                </span>
                <svg viewBox="0 0 36 36" fill="none" className="-mt-1 mr-2 h-8 w-8 text-[#252923]/60">
                  <path
                    d="M26 4C34 14 30 26 16 30"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              {/* Central Circular Ceramic Bowl Food Photograph */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="relative z-10 mx-auto aspect-square w-[78%] max-w-[360px] overflow-hidden rounded-full border-[10px] border-[#F4EFE4] bg-white shadow-[0_26px_46px_-10px_rgba(37,41,35,0.45)] sm:w-[340px] lg:w-[375px]"
              >
                <FoodImage
                  src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=900&q=85"
                  alt="Overhead ceramic bowl of freshly plated artisanal food with herbs"
                  className="h-full w-full"
                />
              </motion.div>

              {/* Polaroid 1 — Local Gems (top-left, -rotate-6 on sm+) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -16, y: 10 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="hidden sm:block sm:absolute sm:left-2 sm:top-4 sm:z-20 lg:left-4"
              >
                <Link
                  to={EDITORIAL_CARDS[0].to}
                  className="group block w-36 -rotate-6 rounded-[4px] border border-[#DCE3D8] bg-white p-2 pb-2.5 shadow-card-hover transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 md:w-40"
                >
                  <div className="aspect-[1/1] w-full overflow-hidden rounded-[2px]">
                    <FoodImage
                      src={EDITORIAL_CARDS[0].image}
                      alt={EDITORIAL_CARDS[0].label}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 text-center font-hand text-[20px] leading-none text-[#252923] group-hover:text-[#174C3C]">
                    {EDITORIAL_CARDS[0].label}
                  </p>
                </Link>
              </motion.div>

              {/* Torn-Edge Checklist Note Card (top-right on sm+) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 16, y: -6 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="hidden sm:block sm:absolute sm:right-0 sm:top-16 sm:z-20 lg:right-2"
              >
                <Link
                  to="/cravematch"
                  className="group block w-40 rotate-2 rounded-[6px] border border-[#E2D8C3] bg-[#F5EFE2] px-3.5 py-3 shadow-card-hover transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 md:w-44"
                >
                  <ul className="space-y-1.5 text-sm font-medium text-[#252923]">
                    {CHECKLIST_ITEMS.map((step, i) => (
                      <li key={step} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5">
                          {i === 0 && (
                            <span
                              className="inline-block h-2 w-2 rounded-full bg-[#A8C686]"
                              aria-hidden="true"
                            />
                          )}
                          <span className={i === 3 ? 'font-semibold text-[#174C3C]' : ''}>
                            {step}
                          </span>
                        </span>
                        <span
                          className="flex h-4 w-4 items-center justify-center rounded-[3px] border border-[#252923]/55 text-[10px] font-bold text-[#174C3C]"
                          aria-hidden="true"
                        >
                          ✓
                        </span>
                      </li>
                    ))}
                  </ul>
                </Link>
              </motion.div>

              {/* Polaroid 2 — Signature Picks (bottom-right, rotate-3 on sm+) */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: 14, y: 12 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.4, delay: 0.26 }}
                className="hidden sm:block sm:absolute sm:bottom-2 sm:right-6 sm:z-20 lg:right-10"
              >
                <Link
                  to={EDITORIAL_CARDS[1].to}
                  className="group block w-36 rotate-3 rounded-[4px] border border-[#DCE3D8] bg-white p-2 pb-2.5 shadow-card-hover transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 md:w-40"
                >
                  <div className="aspect-[1/1] w-full overflow-hidden rounded-[2px]">
                    <FoodImage
                      src={EDITORIAL_CARDS[1].image}
                      alt={EDITORIAL_CARDS[1].label}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 text-center font-hand text-[20px] leading-none text-[#252923] group-hover:text-[#174C3C]">
                    {EDITORIAL_CARDS[1].label}
                  </p>
                </Link>
              </motion.div>

              {/* Mobile Simplified Polaroids (< sm) */}
              <div className="relative z-10 mt-5 grid grid-cols-2 gap-3 sm:hidden">
                {EDITORIAL_CARDS.map((card) => (
                  <Link
                    key={card.label}
                    to={card.to}
                    className="rounded-[4px] border border-[#DCE3D8] bg-white p-2 pb-2.5 shadow-card"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px]">
                      <FoodImage
                        src={card.image}
                        alt={card.label}
                        className="h-full w-full"
                      />
                    </div>
                    <p className="mt-2 text-center font-hand text-xl leading-none text-[#252923]">
                      {card.label}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
