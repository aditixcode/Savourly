import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MENU_ITEMS, POPULAR_DISH_IDS } from '../data/menu';
import { RESTAURANTS } from '../data/restaurants';
import { DishCard } from './DishCard';

export function PopularDishes() {
  const popularDishes = POPULAR_DISH_IDS.map((id) =>
    MENU_ITEMS.find((m) => m.id === id)
  ).filter((m): m is NonNullable<typeof m> => Boolean(m));

  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#174C3C]">
            Most Reordered
          </span>
          <h2 className="mt-1 font-display text-[30px] font-bold tracking-tight text-[#252923] sm:text-[36px]">
            Popular dishes right now
          </h2>
          <p className="mt-1 text-sm text-[#596154]">
            Signature plates loved across your neighbourhood — add straight to your bag
          </p>
        </div>

        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#174C3C] transition-colors hover:text-[#103A2D]"
        >
          <span>Browse full menus</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {popularDishes.map((dish) => {
          const parent = RESTAURANTS.find((r) => r.id === dish.restaurantId);
          return (
            <DishCard
              key={dish.id}
              dish={dish}
              restaurantName={parent?.name ?? 'Partner Kitchen'}
            />
          );
        })}
      </div>
    </section>
  );
}

