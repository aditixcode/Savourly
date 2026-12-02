import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Users, KeyRound } from 'lucide-react';

export function BiteTogetherPlaceholder() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const stateMode = (location.state as { mode?: string } | null)?.mode;
  const mode = stateMode ?? searchParams.get('mode') ?? 'start';
  const isJoin = mode === 'join';

  return (
    <main className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-[20px] border border-[#DCE3D8] bg-white p-7 shadow-card sm:p-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EDE5] px-3 py-1 text-xs font-semibold text-[#174C3C]">
          {isJoin ? <KeyRound className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
          SavourTogether
        </span>

        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#252923] sm:text-4xl">
          {isJoin ? 'Join a Group Order with a Code' : 'Start a Group Order'}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-[#596154] sm:text-base">
          Good food is better shared.{' '}
          {isJoin
            ? 'You chose to join a shared SavourTogether session via invite code.'
            : 'You chose to create a shared SavourTogether group order for your table or team.'}{' '}
          Live multi-user cart synchronization is planned for the FastAPI + PostgreSQL backend milestone and is not active in this frontend-only preview.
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
            Explore Kitchens
          </Link>
        </div>
      </div>
    </main>
  );
}

