import {forwardRef} from 'react';

interface GiftBoxStageProps {
  isOpen: boolean;
  paperAnimKey: number;
  onBoxClick: (originX: number, originY: number) => void;
}

/**
 * Layered 3D purple & sapphire gift box.
 * Clicking springs the box with squash-and-stretch, expands a shockwave halo,
 * flips the lid off in 3D, and smoothly glides a luminous cotton-paper card
 * reading "Afra" up out of the open box interior with twinkling corner stars.
 */
export const GiftBoxStage = forwardRef<HTMLDivElement, GiftBoxStageProps>(
  function GiftBoxStage({isOpen, paperAnimKey, onBoxClick}, ref) {
    return (
      <div
        ref={ref}
        className="relative flex w-full max-w-md flex-col items-center justify-end pt-6"
      >
        {/* Expanding radial shockwave burst ring on open / replay */}
        {isOpen ? (
          <div
            key={`wave-${paperAnimKey}`}
            aria-hidden="true"
            className="gift-shockwave pointer-events-none absolute bottom-[68px] z-10 h-28 w-28 rounded-full border-2 border-[#C4B5FD]/80 shadow-[0_0_32px_rgba(96,165,250,0.65)]"
          />
        ) : null}

        {/* Gliding 3D paper sheet emerging straight out of the box */}
        {isOpen ? (
          <div
            key={paperAnimKey}
            role="status"
            aria-live="polite"
            className="gift-paper-glide relative z-30 mb-8 w-[286px] sm:w-[344px]"
          >
            {/* Floating twinkling 4-point sparkle stars around the paper */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="paper-star-pop pointer-events-none absolute -left-5 -top-4 h-7 w-7 text-[#C4B5FD] drop-shadow-[0_0_12px_rgba(167,139,250,0.9)]"
              style={{animationDelay: '0.1s'}}
            >
              <path
                fill="currentColor"
                d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="paper-star-pop pointer-events-none absolute -right-4 top-6 h-5 w-5 text-[#93C5FD] drop-shadow-[0_0_10px_rgba(96,165,250,0.9)]"
              style={{animationDelay: '0.55s'}}
            >
              <path
                fill="currentColor"
                d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"
              />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="paper-star-pop pointer-events-none absolute -bottom-3 -left-3 h-4 w-4 text-[#DBEAFE] drop-shadow-[0_0_8px_rgba(147,197,253,0.9)]"
              style={{animationDelay: '0.9s'}}
            >
              <path
                fill="currentColor"
                d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4z"
              />
            </svg>

            {/* Tactile layered paper stack shadow (depth!) */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-[5px] translate-y-[6px] rotate-[2.2deg] rounded-xl border border-[#A78BFA]/30 bg-gradient-to-br from-[#C4B5FD]/40 to-[#93C5FD]/35 blur-[1px]"
            />

            {/* Main Cotton Paper Card */}
            <div className="relative overflow-hidden rounded-xl border border-white/80 bg-[linear-gradient(155deg,#FFFFFF_0%,#F4F6FF_46%,#E8ECFF_100%)] px-8 py-9 text-center text-[#131836] shadow-[0_30px_70px_rgba(99,102,241,0.38),0_12px_28px_rgba(59,130,246,0.28)] sm:px-10 sm:py-11">
              {/* Soft sweeping pearl-light glint across paper surface */}
              <div
                aria-hidden="true"
                className="paper-glint-sweep pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/75 to-transparent"
              />

              {/* Subtle fine inner stationery frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-lg border border-[#8B5CF6]/20"
              />

              {/* Delicate ribbon crease seal at top */}
              <div className="relative mx-auto mb-5 flex w-fit items-center justify-center rounded-full border border-[#8B5CF6]/25 bg-gradient-to-r from-[#EEF2FF] to-[#E0E7FF] px-3.5 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#5B4BC4] shadow-sm">
                2027
              </div>

              <p className="relative bg-gradient-to-br from-[#4C1D95] via-[#4338CA] to-[#1D4ED8] bg-clip-text font-serif text-[4rem] font-semibold italic leading-[0.95] tracking-[0.01em] text-transparent drop-shadow-[0_6px_14px_rgba(99,102,241,0.16)] sm:text-[4.85rem]">
                Afra
              </p>

              <div
                aria-hidden="true"
                className="relative mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#6366F1]/45 to-transparent"
              />

              <p className="relative mt-3.5 text-xs font-medium tracking-[0.1em] text-[#475285]">
                Yeni yılın kutlu olsun
              </p>

              {/* Soft bottom-right folded corner highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 rounded-tl-xl bg-gradient-to-br from-[#C4B5FD]/55 to-[#93C5FD]/70 shadow-[-2px_-2px_6px_rgba(99,102,241,0.18)]"
              />
            </div>
          </div>
        ) : null}

        {/* Interactive Layered Gift Box */}
        <button
          key={`box-${paperAnimKey}-${isOpen ? 'o' : 'c'}`}
          type="button"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            onBoxClick(rect.left + rect.width / 2, rect.top + rect.height * 0.34);
          }}
          aria-label={isOpen ? 'Konfetileri tekrar patlat ve kağıdı yeniden fırlat' : 'Kutuyu Aç'}
          className={`group relative flex w-[210px] cursor-pointer items-end justify-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#60A5FA] ${
            isOpen ? 'gift-body-burst h-[128px]' : 'gift-idle h-[182px]'
          }`}
        >
          {/* Ambient radial sapphire-violet glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-1 bottom-2 h-24 rounded-full bg-gradient-to-r from-[#8B5CF6]/42 via-[#3B82F6]/45 to-[#A78BFA]/42 blur-2xl transition-opacity duration-500 ${
              isOpen ? 'opacity-100' : 'opacity-65 group-hover:opacity-95'
            }`}
          />

          {/* Upward aurora light beam pouring from open mouth */}
          {isOpen ? (
            <div
              aria-hidden="true"
              className="gift-beam-open pointer-events-none absolute bottom-[92px] z-10 h-[195px] w-[220px] rounded-full bg-[linear-gradient(to_top,rgba(147,197,253,0.52),rgba(167,139,250,0.28)_50%,transparent_100%)] blur-2xl"
            />
          ) : null}

          {/* Box Back Interior Rim (gives genuine 3D open cavity depth!) */}
          {isOpen ? (
            <div
              aria-hidden="true"
              className="absolute bottom-[96px] z-10 h-[16px] w-[158px] rounded-t-md border border-[#93C5FD]/35 bg-[linear-gradient(180deg,#121036_0%,#2E2A72_100%)] shadow-[inset_0_4px_12px_rgba(96,165,250,0.4)]"
            />
          ) : null}

          {/* Front Box Body */}
          <div className="relative z-20 h-[106px] w-[160px] overflow-hidden rounded-b-xl rounded-t-[4px] border border-[#93C5FD]/30 bg-gradient-to-br from-[#3730A3] via-[#4C1D95] to-[#1E3A8A] shadow-[0_22px_54px_rgba(37,99,235,0.34)]">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-[#080B1A]/45 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#60A5FA] via-[#EDE9FE] to-[#8B5CF6] shadow-[0_0_20px_rgba(167,139,250,0.55)]"
            />
            <div
              aria-hidden="true"
              className="absolute -left-8 -top-8 h-36 w-20 rotate-12 bg-white/10"
            />
          </div>

          {/* 3D Lid + Double Satin Bow */}
          <div
            className={`absolute bottom-[102px] z-30 flex w-[178px] flex-col items-center transition-transform duration-300 ${
              isOpen ? 'gift-lid-open' : 'group-hover:-translate-y-1.5'
            }`}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 48"
              className="mb-[-6px] h-[44px] w-[116px] drop-shadow-[0_6px_14px_rgba(139,92,246,0.45)]"
            >
              <defs>
                <linearGradient id="bowLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#EDE9FE" />
                  <stop offset="55%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
                <linearGradient id="bowRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#DBEAFE" />
                  <stop offset="55%" stopColor="#60A5FA" />
                  <stop offset="100%" stopColor="#2563EB" />
                </linearGradient>
              </defs>
              <path
                d="M60 36 C44 10, 14 4, 10 24 C7 40, 36 42, 60 36 Z"
                fill="url(#bowLeft)"
              />
              <path
                d="M60 36 C76 10, 106 4, 110 24 C113 40, 84 42, 60 36 Z"
                fill="url(#bowRight)"
              />
              <path
                d="M56 34 C44 19, 25 14, 21 25 C28 29, 44 33, 56 34 Z"
                fill="#FFFFFF"
                fillOpacity="0.24"
              />
              <path
                d="M64 34 C76 19, 95 14, 99 25 C92 29, 76 33, 64 34 Z"
                fill="#FFFFFF"
                fillOpacity="0.24"
              />
              <rect
                x="50"
                y="26"
                width="20"
                height="16"
                rx="6"
                fill="url(#bowLeft)"
              />
            </svg>

            <div className="relative h-[30px] w-[178px] overflow-hidden rounded-lg border border-[#C4B5FD]/40 bg-gradient-to-r from-[#2563EB] via-[#5B4BC4] to-[#6D28D9] shadow-[0_8px_24px_rgba(8,11,26,0.52)]">
              <div
                aria-hidden="true"
                className="absolute inset-y-0 left-1/2 w-[28px] -translate-x-1/2 bg-gradient-to-r from-[#60A5FA] via-[#F5F3FF] to-[#A78BFA]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-2 bg-white/18"
              />
            </div>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-10px] h-4 w-[156px] rounded-full bg-black/48 blur-md"
          />
        </button>
      </div>
    );
  },
);
