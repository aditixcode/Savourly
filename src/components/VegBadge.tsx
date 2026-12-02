interface VegBadgeProps {
  isVeg: boolean;
  showLabel?: boolean;
}

export function VegBadge({ isVeg, showLabel = false }: VegBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] ${
          isVeg ? 'border-emerald-600' : 'border-rose-600'
        }`}
        title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
        aria-label={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      >
        {isVeg ? (
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
        ) : (
          <span className="h-0 w-0 border-b-[7px] border-l-[4px] border-r-[4px] border-b-rose-600 border-l-transparent border-r-transparent" />
        )}
      </span>
      {showLabel && (
        <span
          className={`text-xs font-semibold ${
            isVeg ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      )}
    </span>
  );
}

