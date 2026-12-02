import { Link } from 'react-router-dom';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  darkBg?: boolean;
  iconOnly?: boolean;
  showTagline?: boolean;
}

export function BrandLogo({
  size = 'md',
  darkBg = false,
  iconOnly = false,
  showTagline = false,
}: BrandLogoProps) {
  const boxSize =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const iconSize =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  const textSize =
    size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-[26px]' : 'text-[22px]';

  return (
    <Link
      to="/"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Savourly home"
    >
      <span
        className={`${boxSize} flex shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
          darkBg
            ? 'border border-white/25 bg-white/10 text-white'
            : 'bg-[#174C3C] text-[#F7F5EB] shadow-sm'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className={iconSize}
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6.2 15.8c1.7 2.4 4.8 3.3 7.7 2.4 3.4-1.1 5.3-4.9 4.8-10.5-5.4-.2-9.2 1.7-10.4 5.1-.5 1.3-.4 2.8.2 4" />
          <path
            d="M5.5 18.8c3.6-3.4 7.3-6.4 11.5-8.7"
            stroke={darkBg ? '#FFFFFF' : '#A8C686'}
            strokeWidth="1.75"
          />
          <circle
            cx="7.8"
            cy="8.3"
            r="1.15"
            fill={darkBg ? '#E6B88A' : '#E6B88A'}
            stroke="none"
          />
        </svg>
      </span>

      {!iconOnly && (
        <div className="flex flex-col leading-none">
          <span
            className={`${textSize} font-display font-semibold tracking-tight ${
              darkBg ? 'text-white' : 'text-[#174C3C]'
            }`}
          >
            Savourly
          </span>
          {showTagline && (
            <span
              className={`mt-0.5 text-[10px] font-medium tracking-[0.14em] uppercase ${
                darkBg ? 'text-white/75' : 'text-[#596154]'
              }`}
            >
              Discover. Crave. Savour.
            </span>
          )}
        </div>
      )}
    </Link>
  );
}
