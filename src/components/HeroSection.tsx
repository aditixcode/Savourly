import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Leaf, Clock, ShieldCheck } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { FoodImage } from './FoodImage';
import { useAuth } from '../context/AuthContext';

export function HeroSection() {
  const { selectedLocation } = useAuth();

  return (
    <section className="relative overflow-hidden bg-[#F7F5EB] pb-14 pt-8 sm:pb-18 sm:pt-12 lg:pb-24 lg:pt-16">
      {/* Subtle decorative Sage Green botanical shapes */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[440px] rounded-full bg-[#E8EDE5] opacity-90 blur-2xl lg:h-[600px] lg:w-[600px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#A8C686]/20 blur-2xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Copy & Search */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A8C686] bg-[#E8EDE5] px-3.5 py-1.5 text-xs font-semibold text-[#174C3C]">
              <Leaf className="h-3.5 w-3.5 text-[#174C3C]" />
              <span>Delivering in {selectedLocation.area}, {selectedLocation.city}</span>
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-[#252923] sm:text-5xl lg:text-[64px] lg:leading-[1.06]">
              Good food, better moments.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#596154] sm:text-lg">
              Find your next favourite meal, discover local restaurants and enjoy beautiful food delivered to your doorstep.
            </p>

            <div className="mt-8 max-w-xl">
              <SearchBar />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-6 py-3.5 text-sm font-semibold text-white shadow-float transition-colors duration-200 hover:bg-[#103A2D]"
              >
                <span>Explore Food</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/cravematch"
                className="inline-flex items-center gap-2 rounded-xl border border-[#174C3C]/30 bg-white px-6 py-3.5 text-sm font-semibold text-[#174C3C] transition-colors duration-200 hover:border-[#174C3C] hover:bg-[#E8EDE5]/60"
              >
                Try CraveCompass
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-[#DCE3D8] pt-6 text-xs font-medium text-[#596154] sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#174C3C]" />
                Avg. 26 min delivery
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#174C3C]" />
                Curated, FSSAI-verified kitchens
              </span>
            </div>
          </motion.div>

          {/* Right Editorial Natural Daylight Food Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, delay: 0.05 }}
            className="relative lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-3.5 sm:gap-4">
              <div className="col-span-7 overflow-hidden rounded-[20px] border-4 border-white shadow-card-hover">
                <FoodImage
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=85"
                  alt="Warm plated table spread in natural daylight"
                  className="aspect-[4/5] w-full"
                />
              </div>

              <div className="col-span-5 flex flex-col gap-3.5 sm:gap-4">
                <div className="overflow-hidden rounded-[20px] border-4 border-white shadow-card">
                  <FoodImage
                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=85"
                    alt="Fresh botanical harvest bowl with herbs"
                    className="aspect-square w-full"
                  />
                </div>
                <div className="overflow-hidden rounded-[20px] border-4 border-white shadow-card">
                  <FoodImage
                    src="https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=85"
                    alt="Charcoal-roasted spiced Indian platter"
                    className="aspect-[4/3] w-full"
                  />
                </div>
              </div>
            </div>

            <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-[#DCE3D8] bg-white px-4 py-3 shadow-card sm:absolute sm:-bottom-5 sm:left-6 sm:mt-0">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174C3C] text-sm font-bold text-[#E6B88A]">
                4.8★
              </span>
              <div>
                <p className="font-display text-sm font-bold text-[#252923]">
                  Discover. Crave. Savour.
                </p>
                <p className="text-[11px] text-[#596154]">
                  Editorial picks near {selectedLocation.area}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

