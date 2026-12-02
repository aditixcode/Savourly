import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Wallet, Compass } from 'lucide-react';
import { formatINR } from '../utils/format';

export function SmartBitePlaceholder() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const stateBudget = (location.state as { budget?: number } | null)?.budget;
  const paramBudget = Number(searchParams.get('budget'));
  const budget = stateBudget || (Number.isFinite(paramBudget) && paramBudget > 0 ? paramBudget : 300);

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-7 shadow-card sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EDE5] px-3 py-1 text-xs font-semibold text-[#174C3C]">
          <Wallet className="h-3.5 w-3.5" />
          SavourSmart
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#252923] sm:text-4xl">
          Meals under {formatINR(budget)}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#596154] sm:text-base">
          More flavour. Less spending. Budget selection received (<span className="font-semibold text-[#252923]">Under {formatINR(budget)}</span>). The full SavourSmart meal-ranking and checkout-estimate engine will live here in a future milestone.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#174C3C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#103A2D]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Homepage
          </Link>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-xl border border-[#174C3C]/30 bg-white px-5 py-3 text-sm font-semibold text-[#174C3C] transition-colors hover:border-[#174C3C] hover:bg-[#E8EDE5]/60"
          >
            <Compass className="h-4 w-4" />
            Browse All Restaurants
          </Link>
        </div>
      </div>
    </main>
  );
}

