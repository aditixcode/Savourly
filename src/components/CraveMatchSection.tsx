import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CRAVING_OPTIONS } from '../data/cravings';
import { CravingOption } from '../types';
import { FoodImage } from './FoodImage';

export function CraveMatchSection() {
  const navigate = useNavigate();
  const [selectedId, setSelectedId] = useState<string>(CRAVING_OPTIONS[0].id);

  const handleSelectCraving = (craving: CravingOption) => {
    setSelectedId(craving.id);
    navigate(`/cravematch?craving=${encodeURIComponent(craving.slug)}`, {
      state: { craving },
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
            <Sparkles className="h-3.5 w-3.5 text-[#E6B88A]" />
            CraveCompass
          </span>
          <h2 className="mt-1.5 font-display text-[30px] font-bold leading-tight tracking-tight text-[#252923] sm:text-[36px]">
            Your cravings, your direction.
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-[#596154] sm:text-base">
            Select a mood or craving profile to discover personalised kitchens and dishes matched to your preferences.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {CRAVING_OPTIONS.map((craving) => {
          const isSelected = selectedId === craving.id;
          return (
            <button
              key={craving.id}
              type="button"
              onClick={() => handleSelectCraving(craving)}
              className={`group flex flex-col overflow-hidden rounded-[20px] border bg-white text-left transition-all duration-200 hover:-translate-y-1 hover:shadow-card-hover ${
                isSelected
                  ? 'border-[#174C3C] ring-2 ring-[#A8C686]/50 shadow-card'
                  : 'border-[#DCE3D8] shadow-card hover:border-[#A8C686]'
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <FoodImage
                  src={craving.image}
                  alt={craving.title}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-lg bg-[#E8EDE5]/95 px-2.5 py-0.5 text-[11px] font-semibold text-[#174C3C] backdrop-blur-sm">
                  {craving.moodTag}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-lg font-bold text-[#252923] transition-colors group-hover:text-[#174C3C]">
                  {craving.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#596154]">
                  {craving.description}
                </p>
                <span className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-semibold text-[#174C3C]">
                  Explore {craving.suggestedCuisine}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

