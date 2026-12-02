import { FoodCategory } from '../types';
import { FoodImage } from './FoodImage';

interface CategoryCardProps {
  category: FoodCategory;
  active?: boolean;
  onClick: () => void;
}

export function CategoryCard({ category, active = false, onClick }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group flex w-28 shrink-0 flex-col items-center rounded-[18px] border p-3.5 text-center transition-all duration-200 sm:w-32 ${
        active
          ? 'border-[#174C3C] bg-[#A8C686]/25 shadow-card ring-1 ring-[#174C3C]/15'
          : 'border-[#DCE3D8] bg-[#E8EDE5]/75 hover:-translate-y-0.5 hover:border-[#A8C686] hover:bg-[#E8EDE5] hover:shadow-card'
      }`}
    >
      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-white shadow-sm transition-transform duration-300 group-hover:scale-105 sm:h-20 sm:w-20">
        <FoodImage src={category.image} alt={category.name} className="h-full w-full" />
      </div>
      <span
        className={`mt-2.5 text-sm font-bold transition-colors ${
          active ? 'text-[#174C3C]' : 'text-[#252923] group-hover:text-[#174C3C]'
        }`}
      >
        {category.name}
      </span>
      <span className="mt-0.5 line-clamp-1 text-[11px] text-[#596154]">
        {category.subtitle}
      </span>
    </button>
  );
}
