import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star, Clock, Tag } from 'lucide-react';
import { Restaurant } from '../types';
import { useAuth } from '../context/AuthContext';
import { formatINR } from '../utils/format';
import { FoodImage } from './FoodImage';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const { isFavorite, toggleFavorite } = useAuth();
  const favored = isFavorite(restaurant.id);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(restaurant.id, restaurant.name);
  };

  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="group relative flex flex-col overflow-hidden rounded-[20px] border border-[#DCE3D8] bg-white shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-[#A8C686] hover:shadow-card-hover"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <FoodImage
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#252923]/65 via-transparent to-transparent" />

        {restaurant.offerBadge && (
          <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[10px] bg-[#E6B88A] px-2.5 py-1 text-xs font-bold text-[#252923] shadow-sm">
            <Tag className="h-3.5 w-3.5" />
            <span>{restaurant.offerBadge}</span>
          </div>
        )}

        <button
          type="button"
          onClick={handleHeartClick}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition-all duration-200 ${
            favored
              ? 'bg-white text-rose-600 shadow-sm'
              : 'bg-[#252923]/40 text-white hover:bg-white hover:text-rose-600'
          }`}
          aria-label={favored ? `Remove ${restaurant.name} from favourites` : `Add ${restaurant.name} to favourites`}
        >
          <Heart className={`h-4 w-4 ${favored ? 'fill-current' : ''}`} />
        </button>

        {restaurant.isVegOnly && (
          <span className="absolute left-3 top-3 rounded-lg bg-[#E8EDE5]/95 px-2.5 py-0.5 text-[11px] font-bold text-[#174C3C] backdrop-blur-sm">
            Pure Veg
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="line-clamp-1 text-lg font-bold tracking-tight text-[#252923] transition-colors group-hover:text-[#174C3C]">
            {restaurant.name}
          </h3>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#174C3C] px-2 py-0.5 text-xs font-bold text-white">
            <Star className="h-3 w-3 fill-[#E6B88A] text-[#E6B88A]" />
            {restaurant.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-1 line-clamp-1 text-sm text-[#596154]">
          {restaurant.cuisines.join(', ')}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-[#DCE3D8]/80 pt-3 text-xs font-medium text-[#596154]">
          <span className="inline-flex items-center gap-1 font-semibold text-[#252923]">
            <Clock className="h-3.5 w-3.5 text-[#174C3C]" />
            {restaurant.deliveryTimeLabel}
          </span>
          <span>{formatINR(restaurant.priceForTwo)} for two</span>
          <span className="max-w-[90px] truncate text-right">{restaurant.area}</span>
        </div>
      </div>
    </Link>
  );
}
