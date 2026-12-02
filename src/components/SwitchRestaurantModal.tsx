import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function SwitchRestaurantModal() {
  const {
    pendingSwitch,
    restaurantName,
    confirmSwitchRestaurant,
    cancelSwitchRestaurant,
  } = useCart();

  return (
    <AnimatePresence>
      {pendingSwitch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#252923]/45 p-4 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-2xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="switch-restaurant-title"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8EDE5] text-[#174C3C]">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3
              id="switch-restaurant-title"
              className="mt-4 font-display text-xl font-bold text-[#252923]"
            >
              Replace items in cart?
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#596154]">
              Your cart currently contains dishes from{' '}
              <span className="font-semibold text-[#252923]">{restaurantName}</span>.
              Do you want to clear it and add{' '}
              <span className="font-semibold text-[#252923]">
                {pendingSwitch.menuItem.name}
              </span>{' '}
              from{' '}
              <span className="font-semibold text-[#252923]">
                {pendingSwitch.restaurantName}
              </span>
              ?
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={cancelSwitchRestaurant}
                className="rounded-xl border border-[#DCE3D8] bg-[#F7F5EB] px-4 py-3 text-sm font-semibold text-[#252923] transition-colors duration-200 hover:border-[#174C3C]"
              >
                Keep Existing
              </button>
              <button
                type="button"
                onClick={confirmSwitchRestaurant}
                className="rounded-xl bg-[#174C3C] px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#103A2D]"
              >
                Replace &amp; Add
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
