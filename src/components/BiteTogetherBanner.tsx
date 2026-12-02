import { useNavigate } from 'react-router-dom';
import { Users, KeyRound, ArrowRight } from 'lucide-react';

export function BiteTogetherBanner() {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-[24px] bg-[#174C3C] p-7 text-[#F7F5EB] shadow-card-hover sm:p-10 lg:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6B88A]/20 px-3 py-1 text-xs font-semibold text-[#E6B88A]">
              <Users className="h-3.5 w-3.5" />
              SavourTogether
            </span>
            <h2 className="mt-3 font-display text-[30px] font-bold leading-tight tracking-tight text-white sm:text-[38px]">
              Good food is better shared.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#F7F5EB]/80 sm:text-base">
              Create or join a group ordering session, invite friends, contribute dishes to a shared cart, and split the bill effortlessly.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:justify-end">
            <button
              type="button"
              onClick={() =>
                navigate('/bitetogether?mode=start', {
                  state: { mode: 'start' },
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E6B88A] px-5 py-3.5 text-sm font-bold text-[#252923] transition-colors duration-200 hover:bg-[#efd0af]"
            >
              <span>Start a group order</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                navigate('/bitetogether?mode=join', {
                  state: { mode: 'join' },
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-white/20"
            >
              <KeyRound className="h-4 w-4 text-[#E6B88A]" />
              <span>Join with a code</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

