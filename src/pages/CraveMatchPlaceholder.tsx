import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Sparkles, Compass } from 'lucide-react';
import { CRAVING_OPTIONS } from '../data/cravings';
import { CravingOption } from '../types';
import { FoodImage } from '../components/FoodImage';

export function CraveMatchPlaceholder() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const stateCraving = (location.state as { craving?: CravingOption } | null)?.craving;
  const slug = searchParams.get('craving');

  const selected =
    stateCraving ??
    CRAVING_OPTIONS.find((c) => c.slug === slug) ??
    null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="overflow-hidden rounded-[20px] border border-[#DCE3D8] bg-white p-7 shadow-card sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EDE5] px-3 py-1 text-xs font-semibold text-[#174C3C]">
          <Sparkles className="h-3.5 w-3.5 text-[#174C3C]" />
          CraveCompass
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#252923] sm:text-4xl">
          {selected ? selected.title : 'CraveCompass — Your cravings, your direction.'}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#596154] sm:text-base">
          {selected
            ? `You selected the "${selected.title}" (${selected.moodTag}) craving profile. Your cravings, your direction — the full CraveCompass recommendation engine will connect here in an upcoming milestone.`
            : 'Your cravings, your direction. The full mood-to-menu CraveCompass recommendation engine is scheduled for a future milestone.'}
        </p>

        {selected && (
          <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB] p-4 sm:flex-row sm:items-center">
            <div className="h-24 w-full overflow-hidden rounded-xl sm:w-32 shrink-0">
              <FoodImage src={selected.image} alt={selected.title} className="h-full w-full" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
                {selected.moodTag}
              </p>
              <p className="mt-1 text-sm font-medium text-[#252923]">
                {selected.description}
              </p>
              <p className="mt-1 text-xs text-[#596154]">
                Suggested pairing: {selected.suggestedCuisine}
              </p>
            </div>
          </div>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#103A2D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
          {selected && (
            <Link
              to={`/explore?category=${encodeURIComponent(selected.suggestedCuisine)}`}
              className="inline-flex items-center gap-2 rounded-xl border border-[#174C3C]/30 bg-white px-5 py-3 text-sm font-semibold text-[#174C3C] transition-colors hover:border-[#174C3C] hover:bg-[#E8EDE5]/60"
            >
              <Compass className="h-4 w-4" />
              Browse {selected.suggestedCuisine} Kitchens
            </Link>
          )}
        </div>
      </div>
    </main>
  );
}

