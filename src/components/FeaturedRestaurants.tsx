import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RESTAURANTS } from '../data/restaurants';
import { RestaurantCard } from './RestaurantCard';

export function FeaturedRestaurants() {
  const featuredRestaurants = RESTAURANTS.filter((r) => r.featured).slice(0, 8);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
            Curated Kitchens
          </span>
          <h2 className="mt-1 font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[36px]">
            Featured restaurants around you
          </h2>
          <p className="mt-1 text-sm text-[#596154]">
            Handpicked Indian kitchens known for craft, hygiene, and warm hospitality
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174C3C] transition-colors hover:text-[#103A2D]"
        >
          <span>Explore all restaurants</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </div>
    </section>
  );
}

