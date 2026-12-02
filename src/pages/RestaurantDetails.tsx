import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Heart,
  Info,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Tag,
} from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { MENU_ITEMS } from '../data/menu';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/format';
import { FoodImage } from '../components/FoodImage';
import { VegBadge } from '../components/VegBadge';

export function RestaurantDetails() {
  const { id } = useParams<{ id: string }>();
  const restaurant = RESTAURANTS.find((r) => r.id === id);

  const { addItem, updateQuantity, getItemQuantity, totalItems, subtotal } = useCart();
  const { isFavorite, toggleFavorite } = useAuth();

  const [menuQuery, setMenuQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const restaurantMenu = useMemo(
    () => MENU_ITEMS.filter((m) => m.restaurantId === id),
    [id]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(restaurantMenu.map((m) => m.category)))],
    [restaurantMenu]
  );

  const filteredMenu = useMemo(() => {
    const q = menuQuery.trim().toLowerCase();
    return restaurantMenu.filter((item) => {
      if (vegOnly && !item.isVeg) return false;
      if (activeCategory !== 'All' && item.category !== activeCategory) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [restaurantMenu, vegOnly, activeCategory, menuQuery]);

  if (!restaurant) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#252923]">
          Restaurant not found
        </h1>
        <p className="mt-2 text-sm text-[#596154]">
          The restaurant you are looking for may have moved or is unavailable.
        </p>
        <Link
          to="/explore"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#103A2D]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Explore
        </Link>
      </main>
    );
  }

  const favored = isFavorite(restaurant.id);

  return (
    <main className="pb-24">
      {/* Cover Banner */}
      <div className="relative h-56 w-full overflow-hidden sm:h-72 lg:h-80">
        <FoodImage
          src={restaurant.coverImage}
          alt={restaurant.name}
          className="h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#252923]/80 via-[#252923]/30 to-transparent" />

        <div className="absolute left-0 right-0 top-4 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F7F5EB]/95 px-3.5 py-2 text-xs font-bold text-[#252923] backdrop-blur-md transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4 text-[#174C3C]" />
            All Restaurants
          </Link>

          <button
            type="button"
            onClick={() => toggleFavorite(restaurant.id, restaurant.name)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold backdrop-blur-md transition-colors ${favored
                ? 'bg-white text-rose-600'
                : 'bg-[#252923]/55 text-white hover:bg-white hover:text-rose-600'
              }`}
          >
            <Heart className={`h-4 w-4 ${favored ? 'fill-current' : ''}`} />
            {favored ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      {/* Restaurant Info Card */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-14 rounded-[20px] border border-[#DCE3D8] bg-white p-5 shadow-card-hover sm:p-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {restaurant.isVegOnly && (
                  <span className="rounded-lg bg-[#E8EDE5] px-2.5 py-0.5 text-xs font-bold text-[#174C3C]">
                    Pure Veg
                  </span>
                )}
                {restaurant.offerBadge && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#E6B88A] px-2.5 py-0.5 text-xs font-bold text-[#252923]">
                    <Tag className="h-3 w-3" />
                    {restaurant.offerBadge}
                  </span>
                )}
              </div>

              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#252923] sm:text-3xl">
                {restaurant.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-[#596154]">
                {restaurant.cuisines.join(', ')}
              </p>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#596154] sm:text-sm">
                {restaurant.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#DCE3D8] bg-[#F7F5EB] px-4 py-3 sm:flex-col sm:items-end sm:text-right">
              <span className="inline-flex items-center gap-1 rounded-lg bg-[#174C3C] px-2.5 py-1 text-sm font-bold text-white">
                <Star className="h-3.5 w-3.5 fill-[#E6B88A] text-[#E6B88A]" />
                {restaurant.rating.toFixed(1)}
              </span>
              <span className="text-xs font-medium text-[#596154]">
                {restaurant.reviewCount} ratings
              </span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DCE3D8] pt-4 text-xs font-semibold text-[#252923] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#174C3C]" />
              {restaurant.deliveryTimeLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#174C3C]" />
              {restaurant.area}, {restaurant.city} ({restaurant.distanceKm} km)
            </span>
            <span>{formatINR(restaurant.priceForTwo)} for two</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#596154]">
              <Info className="h-3.5 w-3.5" />
              Open {restaurant.openHours} • FSSAI {restaurant.fssaiLicense}
            </span>
          </div>
        </div>

        {/* Menu Search & Filters */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#174C3C]" />
            <input
              type="text"
              value={menuQuery}
              onChange={(e) => setMenuQuery(e.target.value)}
              placeholder="Search in menu..."
              className="w-full rounded-xl border border-[#DCE3D8] bg-white py-2.5 pl-10 pr-4 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none focus:ring-2 focus:ring-[#A8C686]/30"
              aria-label="Search dishes in menu"
            />
          </div>

          {!restaurant.isVegOnly && (
            <label className="inline-flex cursor-pointer items-center gap-2.5 self-start rounded-xl border border-[#DCE3D8] bg-white px-4 py-2 text-xs font-bold text-[#252923] sm:self-auto">
              <span>Veg Only</span>
              <button
                type="button"
                role="switch"
                aria-checked={vegOnly}
                onClick={() => setVegOnly((v) => !v)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${vegOnly ? 'bg-[#174C3C]' : 'bg-[#DCE3D8]'
                  }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform duration-200 ${vegOnly ? 'translate-x-5' : 'translate-x-1'
                    }`}
                />
              </button>
            </label>
          )}
        </div>

        {/* Menu Category Tabs */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition-colors duration-200 ${active
                    ? 'bg-[#174C3C] text-white'
                    : 'border border-[#DCE3D8] bg-white text-[#252923] hover:border-[#A8C686] hover:bg-[#E8EDE5]/70'
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Menu Items List */}
        <div className="mt-6 space-y-4">
          {filteredMenu.length === 0 ? (
            <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-10 text-center">
              <p className="text-base font-bold text-[#252923]">
                No dishes match your search
              </p>
              <button
                type="button"
                onClick={() => {
                  setMenuQuery('');
                  setVegOnly(false);
                  setActiveCategory('All');
                }}
                className="mt-3 text-sm font-bold text-[#174C3C] hover:underline"
              >
                Show full menu
              </button>
            </div>
          ) : (
            filteredMenu.map((item) => {
              const qty = getItemQuantity(item.id);
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-[20px] border border-[#DCE3D8] bg-white p-4 shadow-sm transition-all duration-200 hover:border-[#A8C686] hover:shadow-card sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <VegBadge isVeg={item.isVeg} />
                      {item.isBestseller && (
                        <span className="rounded-md bg-[#E6B88A]/45 px-2 py-0.5 text-[11px] font-bold text-[#252923]">
                          Bestseller
                        </span>
                      )}
                      {item.spiceLevel && (
                        <span className="rounded-md bg-[#E8EDE5] px-2 py-0.5 text-[11px] font-medium text-[#596154]">
                          {item.spiceLevel}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-base font-bold text-[#252923] sm:text-lg">
                      {item.name}
                    </h3>

                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-base font-bold text-[#252923]">
                        {formatINR(item.price)}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-[#596154] line-through">
                          {formatINR(item.originalPrice)}
                        </span>
                      )}
                      {item.serves && (
                        <span className="text-xs text-[#596154]">• {item.serves}</span>
                      )}
                    </div>

                    <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#596154] sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                    <div className="h-24 w-28 overflow-hidden rounded-2xl sm:h-28 sm:w-32">
                      <FoodImage
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full"
                      />
                    </div>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addItem(item, restaurant.name)}
                        className="rounded-xl border border-[#174C3C] bg-[#E8EDE5]/70 px-6 py-2 text-sm font-bold text-[#174C3C] transition-colors duration-200 hover:bg-[#174C3C] hover:text-white sm:-mt-6 sm:bg-white sm:shadow-sm"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="inline-flex items-center rounded-xl bg-[#174C3C] text-white shadow-sm sm:-mt-6">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-3 py-2 transition-opacity hover:opacity-80"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-[26px] text-center text-sm font-bold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-3 py-2 transition-opacity hover:opacity-80"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Sticky View Cart Bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-30 mx-auto max-w-3xl px-4">
          <Link
            to="/cart"
            className="flex items-center justify-between rounded-2xl bg-[#174C3C] px-5 py-3.5 text-white shadow-float transition-transform duration-200 hover:scale-[1.01] hover:bg-[#103A2D]"
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="h-5 w-5 text-[#E6B88A]" />
              <span className="text-sm font-bold">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} • {formatINR(subtotal)}
              </span>
            </div>
            <span className="text-sm font-bold text-[#E6B88A]">View Cart →</span>
          </Link>
        </div>
      )}
    </main>
  );
}
