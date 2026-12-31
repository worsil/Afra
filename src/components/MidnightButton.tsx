import {Gift} from 'lucide-react';
import type {MouseEvent} from 'react';

interface MidnightButtonProps {
  label: string;
  sublabel?: string;
  ariaLabel: string;
  isMidnightReached?: boolean;
  onCelebrate: (originX: number, originY: number) => void;
}

export function MidnightButton({
  label,
  sublabel,
  ariaLabel,
  isMidnightReached = false,
  onCelebrate,
}: MidnightButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX > 0 ? event.clientX : rect.left + rect.width / 2;
    const y = event.clientY > 0 ? event.clientY : rect.top + rect.height / 2;
    onCelebrate(x, y);
  };

  return (
    <div className="relative inline-flex flex-col items-center">
      {/* Ambient sapphire-violet halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-r from-[#7C3AED]/30 via-[#60A5FA]/28 to-[#A78BFA]/30 blur-2xl transition-opacity duration-500 ${
          isMidnightReached ? 'midnight-halo opacity-85' : 'opacity-45'
        }`}
      />

      {/* Rotating violet-to-sapphire shimmer rim */}
      <div className="group relative overflow-hidden rounded-full p-[1.5px] shadow-[0_12px_42px_rgba(99,102,241,0.3)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97]">
        <div
          aria-hidden="true"
          className="midnight-ring-spin pointer-events-none absolute -inset-[120%] bg-[conic-gradient(from_0deg,rgba(139,92,246,0.22)_0deg,rgba(221,214,254,0.95)_62deg,rgba(96,165,250,0.95)_135deg,rgba(124,58,237,0.18)_215deg,rgba(147,197,253,0.9)_295deg,rgba(139,92,246,0.22)_360deg)]"
        />

        <button
          type="button"
          onClick={handleClick}
          aria-label={ariaLabel}
          className="relative z-10 inline-flex min-h-[56px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full bg-[#11162E] px-9 py-4 text-sm font-medium tracking-[0.04em] text-[#F1F5FF] transition-colors duration-200 hover:bg-[#192144] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] sm:px-11 sm:text-[15px]"
        >
          <span
            aria-hidden="true"
            className="midnight-sheen pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-transparent via-[#DBEAFE]/22 to-transparent"
          />

          <Gift className="h-4 w-4 shrink-0 text-[#A78BFA] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
          <span className="whitespace-nowrap">{label}</span>
        </button>
      </div>

      {sublabel ? (
        <p className="mt-4 text-xs tracking-[0.04em] text-[#AEB9D8]">
          {sublabel}
        </p>
      ) : null}
    </div>
  );
}
