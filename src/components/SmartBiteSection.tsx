import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Wallet } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { formatINR } from '../utils/format';

const BUDGET_OPTIONS = [100, 200, 300, 500] as const;

export function SmartBiteSection() {
  const [selectedBudget, setSelectedBudget] = useState<number>(300);
  const navigate = useNavigate();

  const matchingCount = useMemo(
    () => MENU_ITEMS.filter((item) => item.price <= selectedBudget).length,
    [selectedBudget]
  );

  const handleFindMeals = () => {
    navigate(`/smartbite?budget=${selectedBudget}`, {
      state: { budget: selectedBudget },
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-[20px] border border-[#DCE3D8] bg-white p-6 shadow-card sm:p-8 lg:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EDE5] px-3 py-1 text-xs font-semibold text-[#174C3C]">
              <Wallet className="h-3.5 w-3.5" />
              SavourSmart
            </span>
            <h2 className="mt-3 font-display text-[28px] font-bold leading-tight tracking-tight text-[#252923] sm:text-[34px]">
              More flavour. Less spending.
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#596154] sm:text-base">
              Specify your budget and discover meals that fit your spending limit, including estimated checkout costs.
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6 lg:items-end">
            <div className="flex w-full flex-wrap gap-2.5 lg:justify-end" role="radiogroup" aria-label="Select meal budget">
              {BUDGET_OPTIONS.map((amount) => {
                const active = selectedBudget === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedBudget(amount)}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition-all duration-200 ${
                      active
                        ? 'border-[#174C3C] bg-[#174C3C] text-white shadow-sm'
                        : 'border-[#DCE3D8] bg-[#F7F5EB] text-[#252923] hover:border-[#A8C686] hover:bg-[#E8EDE5]'
                    }`}
                  >
                    Under {formatINR(amount)}
                  </button>
                );
              })}
            </div>

            <div className="flex w-full flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE3D8] bg-[#E8EDE5]/55 px-5 py-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-bold text-[#252923]">
                  {matchingCount} curated dishes under {formatINR(selectedBudget)}
                </p>
                <p className="text-xs text-[#596154]">
                  Across tiffins, bowls, curries, and desserts
                </p>
              </div>
              <button
                type="button"
                onClick={handleFindMeals}
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#174C3C] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#103A2D]"
              >
                <span>Find Meals</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

