import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FOOD_CATEGORIES } from '../data/categories';
import { CategoryCard } from './CategoryCard';

export function CuisineExplorer() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollCategories = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -320 : 320,
      behavior: 'smooth',
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
            Cuisine Explorer
          </span>
          <h2 className="mt-1 font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[36px]">
            Browse by kitchen &amp; craft
          </h2>
          <p className="mt-1 text-sm text-[#596154]">
            Pick a cuisine to filter local restaurants across your neighbourhood
          </p>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scrollCategories('left')}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3D8] bg-white text-[#252923] transition-colors duration-200 hover:border-[#174C3C] hover:text-[#174C3C]"
            aria-label="Scroll cuisines left"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollCategories('right')}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3D8] bg-white text-[#252923] transition-colors duration-200 hover:border-[#174C3C] hover:text-[#174C3C]"
            aria-label="Scroll cuisines right"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="no-scrollbar mt-7 flex gap-3.5 overflow-x-auto pb-2 sm:gap-4"
      >
        {FOOD_CATEGORIES.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            onClick={() =>
              navigate(`/explore?category=${encodeURIComponent(category.name)}`)
            }
          />
        ))}
      </div>
    </section>
  );
}

