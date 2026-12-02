import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import { MenuItem } from '../types';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { FoodImage } from './FoodImage';
import { VegBadge } from './VegBadge';

interface DishCardProps {
  dish: MenuItem;
  restaurantName: string;
}

export function DishCard({ dish, restaurantName }: DishCardProps) {
  const { addItem, updateQuantity, getItemQuantity } = useCart();
  const qty = getItemQuantity(dish.id);

  return (
    <div className="group flex flex-col overflow-hidden rounded-[18px] border border-[#DCE3D8] bg-white shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A8C686] hover:shadow-card-hover">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <FoodImage
          src={dish.image}
          alt={dish.name}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        {dish.isBestseller && (
          <span className="absolute left-3 top-3 rounded-lg bg-[#E6B88A] px-2.5 py-1 text-[11px] font-bold text-[#252923] shadow-sm">
            Bestseller
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <VegBadge isVeg={dish.isVeg} />
          {dish.rating && (
            <span className="text-xs font-semibold text-[#174C3C]">
              ★ {dish.rating.toFixed(1)}
            </span>
          )}
        </div>

        <h3 className="mt-2 line-clamp-1 type-card text-[19px] sm:text-[20px] text-[#252923]">
          {dish.name}
        </h3>

        <Link
          to={`/restaurant/${dish.restaurantId}`}
          className="mt-0.5 line-clamp-1 text-xs font-medium text-[#596154] transition-colors hover:text-[#174C3C]"
        >
          {restaurantName}
        </Link>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold text-[#252923]">
              {formatINR(dish.price)}
            </span>
            {dish.originalPrice && (
              <span className="text-xs text-[#596154] line-through">
                {formatINR(dish.originalPrice)}
              </span>
            )}
          </div>

          {qty === 0 ? (
            <button
              type="button"
              onClick={() => addItem(dish, restaurantName)}
              className="rounded-[10px] border border-[#174C3C] bg-[#E8EDE5]/60 px-4 py-1.5 text-xs font-bold text-[#174C3C] transition-colors duration-200 hover:bg-[#174C3C] hover:text-white"
            >
              Add
            </button>
          ) : (
            <div className="inline-flex items-center rounded-[10px] bg-[#174C3C] text-white shadow-sm">
              <button
                type="button"
                onClick={() => updateQuantity(dish.id, -1)}
                className="p-1.5 transition-opacity hover:opacity-80"
                aria-label={`Decrease quantity of ${dish.name}`}
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[24px] text-center text-xs font-bold">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => updateQuantity(dish.id, 1)}
                className="p-1.5 transition-opacity hover:opacity-80"
                aria-label={`Increase quantity of ${dish.name}`}
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

