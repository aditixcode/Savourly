import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Compass, Users, Wallet } from 'lucide-react';

const DISCOVERY_FEATURES = [
  {
    name: 'CraveCompass',
    description: 'Find food for your mood.',
    to: '/cravematch',
    Icon: Compass,
    iconClass: 'bg-[#E4ECD8] text-[#174C3C]',
  },
  {
    name: 'SavourSmart',
    description: 'Eat well within your budget.',
    to: '/smartbite',
    Icon: Wallet,
    iconClass: 'bg-[#F5E4CE] text-[#8E5D2C]',
  },
  {
    name: 'SavourTogether',
    description: 'Bring everyone to the table.',
    to: '/bitetogether',
    Icon: Users,
    iconClass: 'bg-[#F2DFD8] text-[#8E4B3E]',
  },
  {
    name: 'The Savour Edit',
    description: 'Every dish has a story.',
    to: '/stories',
    Icon: BookOpen,
    iconClass: 'bg-[#EAE7DD] text-[#252923]',
  },
] as const;

export function FeatureDiscoveryStrip() {
  return (
    <section
      aria-label="Savourly discovery features"
      className="relative z-20 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8"
    >
      <div className="overflow-hidden rounded-[20px] border border-[#DCE3D8]/90 bg-[#F7F4EA]/95 shadow-[0_14px_34px_-12px_rgba(23,76,60,0.12)] backdrop-blur-sm">
        <div className="grid grid-cols-1 divide-y divide-[#DCE3D8]/80 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {DISCOVERY_FEATURES.map((item, idx) => {
            const Icon = item.Icon;
            const tabletBorders =
              idx === 0
                ? 'sm:border-b sm:border-r sm:border-[#DCE3D8]/80 lg:border-b-0 lg:border-r-0'
                : idx === 1
                ? 'sm:border-b sm:border-[#DCE3D8]/80 lg:border-b-0'
                : idx === 2
                ? 'sm:border-r sm:border-[#DCE3D8]/80 lg:border-r-0'
                : '';

            return (
              <Link
                key={item.name}
                to={item.to}
                className={`group flex items-center justify-between gap-3 px-5 py-4 transition-colors duration-200 hover:bg-white/80 sm:px-6 sm:py-5 ${tabletBorders}`}
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${item.iconClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-sans text-[15px] font-bold text-[#252923] transition-colors group-hover:text-[#174C3C]">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[#596154]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <ArrowRight className="h-4 w-4 shrink-0 text-[#596154] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#174C3C]" />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
