import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from '../types';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';
import { FoodImage } from './FoodImage';
import { VegBadge } from './VegBadge';

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();
  const { menuItem, quantity } = item;

  return (
    <div className="flex items-start gap-3.5 rounded-[18px] border border-[#DCE3D8] bg-white p-3.5 shadow-xs transition-shadow hover:shadow-card sm:items-center sm:gap-4 sm:p-4">
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl sm:h-24 sm:w-24">
        <FoodImage src={menuItem.image} alt={menuItem.name} className="h-full w-full" />
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <VegBadge isVeg={menuItem.isVeg} />
            <h4 className="mt-1 text-sm font-bold text-[#252923] sm:text-base">
              {menuItem.name}
            </h4>
            <p className="mt-0.5 text-xs font-medium text-[#596154]">
              {formatINR(menuItem.price)} each
            </p>
          </div>

          <button
            type="button"
            onClick={() => removeItem(menuItem.id)}
            className="rounded-lg p-1.5 text-[#596154] transition-colors hover:bg-rose-50 hover:text-rose-700"
            aria-label={`Remove ${menuItem.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex items-center rounded-[10px] border border-[#DCE3D8] bg-[#F7F5EB]">
            <button
              type="button"
              onClick={() => updateQuantity(menuItem.id, -1)}
              className="px-2.5 py-1.5 text-[#252923] transition-colors hover:text-[#174C3C]"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[28px] text-center text-sm font-bold text-[#252923]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => updateQuantity(menuItem.id, 1)}
              className="px-2.5 py-1.5 text-[#174C3C] transition-colors hover:bg-[#E8EDE5]"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <span className="text-sm font-bold text-[#252923] sm:text-base">
            {formatINR(menuItem.price * quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}
