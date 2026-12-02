import { RotateCcw, Star } from 'lucide-react';

export interface FilterState {
  selectedCuisines: string[];
  vegOnly: boolean;
  minRating: number;
  priceRange: 'all' | 'budget' | 'mid' | 'premium';
  sortBy: 'popularity' | 'rating' | 'delivery' | 'price_low' | 'price_high';
}

interface FilterSidebarProps {
  availableCuisines: string[];
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onClearAll: () => void;
  activeFilterCount: number;
}

export function FilterSidebar({
  availableCuisines,
  filters,
  onChange,
  onClearAll,
  activeFilterCount,
}: FilterSidebarProps) {
  const toggleCuisine = (cuisine: string) => {
    const exists = filters.selectedCuisines.includes(cuisine);
    const next = exists
      ? filters.selectedCuisines.filter((c) => c !== cuisine)
      : [...filters.selectedCuisines, cuisine];
    onChange({ ...filters, selectedCuisines: next });
  };

  return (
    <aside className="rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card">
      <div className="flex items-center justify-between border-b border-[#DCE3D8] pb-4">
        <div>
          <h2 className="text-base font-bold text-[#252923]">Filters</h2>
          {activeFilterCount > 0 && (
            <p className="text-xs text-[#596154]">{activeFilterCount} active</p>
          )}
        </div>
        <button
          type="button"
          onClick={onClearAll}
          disabled={activeFilterCount === 0}
          className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#174C3C] transition-colors hover:bg-[#E8EDE5] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Clear all
        </button>
      </div>

      {/* Pure Veg Toggle */}
      <div className="border-b border-[#DCE3D8] py-4">
        <label className="flex cursor-pointer items-center justify-between">
          <div>
            <p className="text-sm font-semibold text-[#252923]">Pure Veg Only</p>
            <p className="text-xs text-[#596154]">Show 100% vegetarian kitchens</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={filters.vegOnly}
            onClick={() => onChange({ ...filters, vegOnly: !filters.vegOnly })}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors duration-200 ${
              filters.vegOnly ? 'bg-[#174C3C]' : 'bg-[#DCE3D8]'
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform duration-200 ${
                filters.vegOnly ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </label>
      </div>

      {/* Rating Filter */}
      <div className="border-b border-[#DCE3D8] py-4">
        <p className="text-sm font-semibold text-[#252923]">Minimum Rating</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { label: 'Any', value: 0 },
            { label: '4.0+', value: 4.0 },
            { label: '4.5+', value: 4.5 },
            { label: '4.7+', value: 4.7 },
          ].map((opt) => {
            const active = filters.minRating === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                onClick={() => onChange({ ...filters, minRating: opt.value })}
                className={`inline-flex items-center gap-1 rounded-[10px] border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? 'border-[#174C3C] bg-[#E8EDE5] text-[#174C3C]'
                    : 'border-[#DCE3D8] bg-[#F7F5EB]/70 text-[#252923] hover:border-[#A8C686]'
                }`}
              >
                {opt.value > 0 && <Star className="h-3 w-3 fill-current" />}
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price for Two */}
      <div className="border-b border-[#DCE3D8] py-4">
        <p className="text-sm font-semibold text-[#252923]">Cost for Two</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {[
            { label: 'All Prices', value: 'all' as const },
            { label: 'Under ₹350', value: 'budget' as const },
            { label: '₹350 – ₹600', value: 'mid' as const },
            { label: '₹600+', value: 'premium' as const },
          ].map((opt) => {
            const active = filters.priceRange === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...filters, priceRange: opt.value })}
                className={`rounded-[10px] border px-2.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                  active
                    ? 'border-[#174C3C] bg-[#E8EDE5] text-[#174C3C]'
                    : 'border-[#DCE3D8] bg-[#F7F5EB]/70 text-[#252923] hover:border-[#A8C686]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cuisines */}
      <div className="pt-4">
        <p className="text-sm font-semibold text-[#252923]">Cuisines &amp; Categories</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {availableCuisines.map((cuisine) => {
            const active = filters.selectedCuisines.includes(cuisine);
            return (
              <button
                key={cuisine}
                type="button"
                onClick={() => toggleCuisine(cuisine)}
                className={`rounded-[10px] border px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  active
                    ? 'border-[#174C3C] bg-[#174C3C] text-white'
                    : 'border-[#DCE3D8] bg-[#F7F5EB]/70 text-[#252923] hover:border-[#A8C686] hover:bg-[#E8EDE5]/60'
                }`}
              >
                {cuisine}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
