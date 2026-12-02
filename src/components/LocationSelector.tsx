import React, { useState } from 'react';
import { MapPin, ChevronDown, X, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { DELIVERY_LOCATIONS } from '../data/categories';

interface LocationSelectorProps {
  compact?: boolean;
  onSelect?: () => void;
}

export function LocationSelector({ compact = false, onSelect }: LocationSelectorProps) {
  const { selectedLocation, setSelectedLocation } = useAuth();
  const [open, setOpen] = useState(false);
  const [customArea, setCustomArea] = useState('');
  const [customCity, setCustomCity] = useState('Bengaluru');

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customArea.trim()) return;
    setSelectedLocation({ city: customCity, area: customArea.trim() });
    setCustomArea('');
    setOpen(false);
    onSelect?.();
  };

  return (
    <>
      {compact ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-between rounded-xl border border-[#DCE3D8] bg-[#F7F5EB] px-3.5 py-2.5 text-left"
        >
          <span className="flex items-center gap-2 text-sm font-semibold text-[#252923]">
            <MapPin className="h-4 w-4 text-[#174C3C]" />
            {selectedLocation.area}, {selectedLocation.city}
          </span>
          <span className="text-xs font-semibold text-[#174C3C]">Change</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="hidden items-center gap-1.5 rounded-full border border-[#DCE3D8]/90 bg-[#FBF9F3] px-3.5 py-1.5 text-left shadow-sm transition-colors duration-200 hover:border-[#174C3C]/50 sm:inline-flex"
          aria-label="Change delivery location"
        >
          <MapPin className="h-4 w-4 shrink-0 text-[#174C3C]" />
          <span className="max-w-[140px] truncate text-xs font-semibold text-[#252923] lg:max-w-[190px]">
            {selectedLocation.area}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-[#596154]" />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#252923]/45 p-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-2xl"
              role="dialog"
              aria-modal="true"
              aria-label="Select delivery location"
            >
              <div className="flex items-center justify-between">
                <h3 className="type-card text-[20px] text-[#252923]">
                  Choose delivery location
                </h3>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl p-1.5 text-[#596154] hover:bg-[#E8EDE5] hover:text-[#174C3C]"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-2">
                {DELIVERY_LOCATIONS.map((loc) => {
                  const active =
                    selectedLocation.area === loc.area &&
                    selectedLocation.city === loc.city;
                  return (
                    <button
                      key={`${loc.city}-${loc.area}`}
                      type="button"
                      onClick={() => {
                        setSelectedLocation(loc);
                        setOpen(false);
                        onSelect?.();
                      }}
                      className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition-colors ${
                        active
                          ? 'border-[#174C3C] bg-[#E8EDE5]'
                          : 'border-[#DCE3D8] hover:border-[#A8C686]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-[#174C3C]" />
                        <div>
                          <p className="text-sm font-semibold text-[#252923]">{loc.area}</p>
                          <p className="text-xs text-[#596154]">{loc.city}</p>
                        </div>
                      </div>
                      {active && <Check className="h-4 w-4 text-[#174C3C]" />}
                    </button>
                  );
                })}
              </div>

              <form onSubmit={handleCustomSubmit} className="mt-5 border-t border-[#DCE3D8] pt-4">
                <p className="text-xs font-semibold text-[#596154]">
                  Or enter a custom neighbourhood
                </p>
                <div className="mt-2 flex gap-2">
                  <select
                    value={customCity}
                    onChange={(e) => setCustomCity(e.target.value)}
                    className="rounded-xl border border-[#DCE3D8] bg-[#F7F5EB] px-2.5 py-2 text-xs font-semibold text-[#252923] focus:border-[#174C3C] focus:outline-none"
                  >
                    <option>Bengaluru</option>
                    <option>Mumbai</option>
                    <option>Delhi</option>
                    <option>Hyderabad</option>
                    <option>Pune</option>
                  </select>
                  <input
                    type="text"
                    value={customArea}
                    onChange={(e) => setCustomArea(e.target.value)}
                    placeholder="e.g. Whitefield Main Rd"
                    className="min-w-0 flex-1 rounded-xl border border-[#DCE3D8] px-3 py-2 text-sm text-[#252923] focus:border-[#174C3C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-[#174C3C] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#103A2D]"
                  >
                    Set
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

