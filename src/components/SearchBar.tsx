import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Store, Utensils } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { MENU_ITEMS } from '../data/menu';
import { formatINR } from '../utils/format';

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onSearchSubmit?: (query: string) => void;
  className?: string;
  showInstantDropdown?: boolean;
  variant?: 'default' | 'pill';
}

export function SearchBar({
  initialQuery = '',
  placeholder = 'Search for biryani, masala dosa, pizzas or kitchens...',
  onSearchSubmit,
  className = '',
  showInstantDropdown = true,
  variant = 'default',
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed || !showInstantDropdown) return { restaurants: [], dishes: [] };

    const matchingRestaurants = RESTAURANTS.filter(
      (r) =>
        r.name.toLowerCase().includes(trimmed) ||
        r.cuisines.some((c) => c.toLowerCase().includes(trimmed))
    ).slice(0, 3);

    const matchingDishes = MENU_ITEMS.filter((m) =>
      m.name.toLowerCase().includes(trimmed)
    ).slice(0, 4);

    return { restaurants: matchingRestaurants, dishes: matchingDishes };
  }, [query, showInstantDropdown]);

  const hasDropdown =
    focused &&
    showInstantDropdown &&
    query.trim().length > 0 &&
    (suggestions.restaurants.length > 0 || suggestions.dishes.length > 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    if (onSearchSubmit) {
      onSearchSubmit(query.trim());
    } else {
      navigate(query.trim() ? `/explore?q=${encodeURIComponent(query.trim())}` : '/explore');
    }
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className}`}>
      <form
        onSubmit={handleSubmit}
        className={`flex items-center border border-[#DCE3D8] bg-white p-1.5 shadow-card transition-all duration-200 focus-within:border-[#174C3C] focus-within:ring-4 focus-within:ring-[#A8C686]/25 ${
          variant === 'pill' ? 'rounded-full' : 'rounded-2xl'
        }`}
      >
        <Search className="ml-4 h-5 w-5 shrink-0 text-[#252923]/70" />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            if (onSearchSubmit && !showInstantDropdown) {
              onSearchSubmit(e.target.value);
            }
          }}
          placeholder={placeholder}
          className="w-full bg-transparent px-3 py-2.5 text-sm text-[#252923] placeholder:text-[#596154]/80 focus:outline-none sm:text-base"
          aria-label="Search restaurants and dishes"
        />
        <button
          type="submit"
          aria-label="Search"
          className={`inline-flex shrink-0 items-center justify-center gap-1.5 bg-[#174C3C] text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#103A2D] ${
            variant === 'pill'
              ? 'h-10 w-14 rounded-full sm:w-16'
              : 'rounded-xl px-4 py-2.5'
          }`}
        >
          {variant !== 'pill' && <span className="hidden sm:inline">Search</span>}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {hasDropdown && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[#DCE3D8] bg-white shadow-card-hover">
          {suggestions.restaurants.length > 0 && (
            <div className="p-2">
              <p className="px-3 py-1 text-xs font-semibold text-[#596154]">
                Restaurants
              </p>
              {suggestions.restaurants.map((rest) => (
                <button
                  key={rest.id}
                  type="button"
                  onClick={() => {
                    setFocused(false);
                    navigate(`/restaurant/${rest.id}`);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#E8EDE5]"
                >
                  <Store className="h-4 w-4 shrink-0 text-[#174C3C]" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-[#252923]">
                      {rest.name}
                    </p>
                    <p className="truncate text-xs text-[#596154]">
                      {rest.cuisines.join(', ')} • {rest.area}
                    </p>
                  </div>
                  <span className="rounded-md bg-[#E8EDE5] px-2 py-0.5 text-xs font-semibold text-[#174C3C]">
                    ★ {rest.rating}
                  </span>
                </button>
              ))}
            </div>
          )}

          {suggestions.dishes.length > 0 && (
            <div className="border-t border-[#DCE3D8] p-2">
              <p className="px-3 py-1 text-xs font-semibold text-[#596154]">Dishes</p>
              {suggestions.dishes.map((dish) => {
                const parent = RESTAURANTS.find((r) => r.id === dish.restaurantId);
                return (
                  <button
                    key={dish.id}
                    type="button"
                    onClick={() => {
                      setFocused(false);
                      navigate(`/restaurant/${dish.restaurantId}`);
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-[#E8EDE5]"
                  >
                    <Utensils className="h-4 w-4 shrink-0 text-[#596154]" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#252923]">
                        {dish.name}
                      </p>
                      <p className="truncate text-xs text-[#596154]">
                        at {parent?.name}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[#174C3C]">
                      {formatINR(dish.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
