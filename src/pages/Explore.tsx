import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ArrowUpDown, SearchX, Heart } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { MENU_ITEMS } from '../data/menu';
import { FOOD_CATEGORIES } from '../data/categories';
import { useAuth } from '../context/AuthContext';
import { SearchBar } from '../components/SearchBar';
import { RestaurantCard } from '../components/RestaurantCard';
import { FilterSidebar, FilterState } from '../components/FilterSidebar';
import { CategoryCard } from '../components/CategoryCard';

const ALL_CUISINES = Array.from(
  new Set(RESTAURANTS.flatMap((r) => r.cuisines))
).sort();

const DEFAULT_FILTERS: FilterState = {
  selectedCuisines: [],
  vegOnly: false,
  minRating: 0,
  priceRange: 'all',
  sortBy: 'popularity',
};

export function Explore() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { favorites, selectedLocation } = useAuth();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const initialQuery = searchParams.get('q') ?? '';
  const initialCategory = searchParams.get('category') ?? '';
  const savedOnlyParam = searchParams.get('saved') === 'true';

  const [query, setQuery] = useState(initialQuery);
  const [savedOnly, setSavedOnly] = useState(savedOnlyParam);
  const [filters, setFilters] = useState<FilterState>(() => ({
    ...DEFAULT_FILTERS,
    selectedCuisines: initialCategory ? [initialCategory] : [],
  }));

  useEffect(() => {
    const q = searchParams.get('q') ?? '';
    const cat = searchParams.get('category') ?? '';
    const saved = searchParams.get('saved') === 'true';
    setQuery(q);
    setSavedOnly(saved);
    if (cat) {
      setFilters((prev) => ({
        ...prev,
        selectedCuisines: [cat],
      }));
    }
  }, [searchParams]);

  const activeFilterCount =
    filters.selectedCuisines.length +
    (filters.vegOnly ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    (filters.priceRange !== 'all' ? 1 : 0) +
    (savedOnly ? 1 : 0) +
    (query.trim() ? 1 : 0);

  const clearAllFilters = () => {
    setQuery('');
    setSavedOnly(false);
    setFilters(DEFAULT_FILTERS);
    setSearchParams({});
  };

  const filteredRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase();

    const matched = RESTAURANTS.filter((rest) => {
      if (savedOnly && !favorites.includes(rest.id)) return false;

      if (q) {
        const matchesRest =
          rest.name.toLowerCase().includes(q) ||
          rest.area.toLowerCase().includes(q) ||
          rest.cuisines.some((c) => c.toLowerCase().includes(q));

        const matchesMenu = MENU_ITEMS.some(
          (m) =>
            m.restaurantId === rest.id &&
            (m.name.toLowerCase().includes(q) ||
              m.category.toLowerCase().includes(q))
        );

        if (!matchesRest && !matchesMenu) return false;
      }

      if (filters.vegOnly && !rest.isVegOnly) return false;
      if (rest.rating < filters.minRating) return false;

      if (filters.priceRange === 'budget' && rest.priceForTwo >= 350) return false;
      if (
        filters.priceRange === 'mid' &&
        (rest.priceForTwo < 350 || rest.priceForTwo > 600)
      ) {
        return false;
      }
      if (filters.priceRange === 'premium' && rest.priceForTwo <= 600) return false;

      if (filters.selectedCuisines.length > 0) {
        const hasMatch = filters.selectedCuisines.some((selected) =>
          rest.cuisines.some(
            (c) => c.toLowerCase() === selected.toLowerCase()
          )
        );
        if (!hasMatch) return false;
      }

      return true;
    });

    const sorted = [...matched];
    switch (filters.sortBy) {
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'delivery':
        sorted.sort((a, b) => a.deliveryTimeMins - b.deliveryTimeMins);
        break;
      case 'price_low':
        sorted.sort((a, b) => a.priceForTwo - b.priceForTwo);
        break;
      case 'price_high':
        sorted.sort((a, b) => b.priceForTwo - a.priceForTwo);
        break;
      case 'popularity':
      default:
        sorted.sort((a, b) => b.popularityScore - a.popularityScore);
        break;
    }

    return sorted;
  }, [query, filters, savedOnly, favorites]);

  const handleCategoryQuickClick = (categoryName: string) => {
    const alreadySelected =
      filters.selectedCuisines.length === 1 &&
      filters.selectedCuisines[0] === categoryName;
    if (alreadySelected) {
      setFilters((prev) => ({ ...prev, selectedCuisines: [] }));
      setSearchParams({});
    } else {
      setFilters((prev) => ({ ...prev, selectedCuisines: [categoryName] }));
      setSearchParams({ category: categoryName });
    }
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header & Search */}
      <div className="flex flex-col gap-5 border-b border-[#DCE3D8] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[36px]">
            Explore Restaurants
          </h1>
          <p className="mt-1 text-sm text-[#596154]">
            Delivering to <span className="font-semibold text-[#252923]">{selectedLocation.area}</span> •{' '}
            {filteredRestaurants.length} kitchens found
          </p>
        </div>

        <div className="w-full md:max-w-md">
          <SearchBar
            initialQuery={query}
            showInstantDropdown={false}
            placeholder="Filter by restaurant, dish, or cuisine..."
            onSearchSubmit={(val) => setQuery(val)}
          />
        </div>
      </div>

      {/* Category Strip */}
      <div className="no-scrollbar mt-6 flex gap-3 overflow-x-auto pb-2">
        {FOOD_CATEGORIES.map((cat) => (
          <CategoryCard
            key={cat.id}
            category={cat}
            active={filters.selectedCuisines.includes(cat.name)}
            onClick={() => handleCategoryQuickClick(cat.name)}
          />
        ))}
      </div>

      {/* Controls Bar */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DCE3D8] bg-white px-3.5 py-2 text-xs font-bold text-[#252923] shadow-sm lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#174C3C]" />
            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
          </button>

          <button
            type="button"
            onClick={() => setSavedOnly((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition-colors duration-200 ${
              savedOnly
                ? 'border-rose-300 bg-rose-50 text-rose-700'
                : 'border-[#DCE3D8] bg-white text-[#252923] hover:border-rose-300'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${savedOnly ? 'fill-current' : ''}`} />
            Favourites ({favorites.length})
          </button>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex items-center gap-1 rounded-xl bg-[#E8EDE5] px-3 py-2 text-xs font-bold text-[#174C3C] transition-colors hover:bg-[#174C3C] hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
              Clear all
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <ArrowUpDown className="h-4 w-4 text-[#596154]" />
          <label htmlFor="sort-select" className="text-xs font-semibold text-[#596154]">
            Sort:
          </label>
          <select
            id="sort-select"
            value={filters.sortBy}
            onChange={(e) =>
              setFilters({
                ...filters,
                sortBy: e.target.value as FilterState['sortBy'],
              })
            }
            className="rounded-xl border border-[#DCE3D8] bg-white px-3 py-2 text-xs font-bold text-[#252923] focus:border-[#174C3C] focus:outline-none"
          >
            <option value="popularity">Popularity</option>
            <option value="rating">Rating: High to Low</option>
            <option value="delivery">Delivery Time: Fastest</option>
            <option value="price_low">Cost for Two: Low to High</option>
            <option value="price_high">Cost for Two: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="mt-6 grid gap-7 lg:grid-cols-12">
        <div className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24">
            <FilterSidebar
              availableCuisines={ALL_CUISINES}
              filters={filters}
              onChange={setFilters}
              onClearAll={clearAllFilters}
              activeFilterCount={activeFilterCount}
            />
          </div>
        </div>

        <div className="lg:col-span-9">
          {filteredRestaurants.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[20px] border border-[#DCE3D8] bg-white px-6 py-16 text-center shadow-card">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EDE5] text-[#174C3C]">
                <SearchX className="h-8 w-8" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#252923]">
                No restaurants match these filters
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#596154]">
                Try clearing a cuisine or rating filter, or search for another dish like Biryani, Dosa, or Pizza.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 rounded-xl bg-[#174C3C] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#103A2D]"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#252923]/45 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="h-full w-full max-w-sm overflow-y-auto bg-[#F7F5EB] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-[#252923]">
                Filter Restaurants
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="rounded-xl p-1.5 text-[#596154] hover:bg-[#E8EDE5]"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterSidebar
              availableCuisines={ALL_CUISINES}
              filters={filters}
              onChange={setFilters}
              onClearAll={clearAllFilters}
              activeFilterCount={activeFilterCount}
            />
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="mt-5 w-full rounded-xl bg-[#174C3C] py-3 text-sm font-bold text-white hover:bg-[#103A2D]"
            >
              Show {filteredRestaurants.length} restaurants
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
