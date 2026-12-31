/**
 * Pure date, countdown, purple-blue confetti particle engine, praise cycling, and wish validation helpers.
 */

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalMs: number;
  isReached: boolean;
  targetYear: number;
}

export type ConfettiShape = 'ribbon' | 'foil' | 'spark' | 'circle';

export interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  aspect: number;
  color: string;
  shimmerColor: string;
  rotation: number;
  rotationSpeed: number;
  tilt: number;
  tiltSpeed: number;
  gravity: number;
  drag: number;
  life: number;
  maxLife: number;
  shape: ConfettiShape;
  flutterPhase: number;
  flutterSpeed: number;
}

export interface WishItem {
  id: string;
  text: string;
  createdAt: string;
}

export const CONFETTI_PALETTE: ReadonlyArray<{base: string; shimmer: string}> = [
  {base: '#8B5CF6', shimmer: '#DDD6FE'}, // Twilight Violet
  {base: '#A78BFA', shimmer: '#F5F3FF'}, // Soft Lavender
  {base: '#3B82F6', shimmer: '#DBEAFE'}, // Sapphire Blue
  {base: '#60A5FA', shimmer: '#EFF6FF'}, // Sky Blue
  {base: '#C4B5FD', shimmer: '#FFFFFF'}, // Pale Iris
  {base: '#93C5FD', shimmer: '#FFFFFF'}, // Ice Periwinkle
];

export const WISH_STORAGE_KEY = 'afra_2027_wishes_v1';
export const MAX_WISH_LENGTH = 160;
export const MIN_WISH_LENGTH = 2;

/**
 * Returns the target Date for the celebration.
 * During Dec 2026 (or any non-early-January date), targets Jan 1 00:00:00 of next year.
 * During Jan 1–7, targets Jan 1 00:00:00 of the current year so the celebration stays at 00:00.
 */
export function getNextNewYearTarget(now: Date): Date {
  const year = now.getFullYear();
  const isEarlyJanuary = now.getMonth() === 0 && now.getDate() <= 7;
  const targetYear = isEarlyJanuary ? year : year + 1;
  return new Date(targetYear, 0, 1, 0, 0, 0, 0);
}

/**
 * Computes zero-padded countdown components clamped safely at 00:00:00.
 */
export function computeCountdownParts(now: Date, target: Date): CountdownParts {
  const rawMs = target.getTime() - now.getTime();
  const isReached = rawMs <= 0;
  const totalMs = Math.max(0, rawMs);
  const totalSeconds = Math.floor(totalMs / 1000);

  const daysNum = Math.floor(totalSeconds / 86400);
  const hoursNum = Math.floor((totalSeconds % 86400) / 3600);
  const minutesNum = Math.floor((totalSeconds % 3600) / 60);
  const secondsNum = totalSeconds % 60;

  return {
    days: String(daysNum).padStart(2, '0'),
    hours: String(hoursNum).padStart(2, '0'),
    minutes: String(minutesNum).padStart(2, '0'),
    seconds: String(secondsNum).padStart(2, '0'),
    totalMs,
    isReached,
    targetYear: target.getFullYear(),
  };
}

/**
 * Generates a burst of purple, blue, lavender, and ice-silver confetti ribbons, foils, and sparks.
 * Accepts an optional RNG for deterministic unit testing.
 */
export function createConfettiBurst(
  originX: number,
  originY: number,
  count: number,
  angleCenterRad: number,
  spreadRad: number,
  speedMin: number,
  speedMax: number,
  rng: () => number = Math.random,
): ConfettiParticle[] {
  const shapes: ConfettiShape[] = ['ribbon', 'foil', 'foil', 'spark', 'circle'];
  const particles: ConfettiParticle[] = [];

  for (let i = 0; i < count; i++) {
    const angle = angleCenterRad + (rng() - 0.5) * spreadRad;
    const speed = speedMin + rng() * (speedMax - speedMin);
    const shape = shapes[Math.floor(rng() * shapes.length)];
    const swatch = CONFETTI_PALETTE[Math.floor(rng() * CONFETTI_PALETTE.length)];
    const size =
      shape === 'spark'
        ? 2.4 + rng() * 2.6
        : shape === 'ribbon'
          ? 6 + rng() * 5.5
          : 5.5 + rng() * 6;

    particles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      size,
      aspect: shape === 'ribbon' ? 2.5 + rng() * 1.4 : shape === 'circle' ? 1 : 0.55 + rng() * 0.45,
      color: swatch.base,
      shimmerColor: swatch.shimmer,
      rotation: rng() * Math.PI * 2,
      rotationSpeed: (rng() - 0.5) * 0.24,
      tilt: rng() * Math.PI * 2,
      tiltSpeed: 0.08 + rng() * 0.16,
      gravity: shape === 'spark' ? 0.1 : 0.145 + rng() * 0.06,
      drag: shape === 'spark' ? 0.968 : 0.982,
      life: 0,
      maxLife: shape === 'spark' ? 60 + rng() * 40 : 155 + rng() * 95,
      shape,
      flutterPhase: rng() * Math.PI * 2,
      flutterSpeed: 0.06 + rng() * 0.08,
    });
  }

  return particles;
}

/**
 * Advances the active praise card index cleanly around the deck without out-of-bounds errors.
 */
export function getNextPraiseIndex(currentIndex: number, total: number): number {
  if (total <= 0) return 0;
  return (Math.max(0, currentIndex) + 1) % total;
}

/**
 * Validates and normalizes a New Year wish message in Turkish.
 */
export function validateWishText(raw: string): {ok: true; text: string} | {ok: false; error: string} {
  const cleaned = raw.replace(/\s+/g, ' ').trim();
  if (cleaned.length < MIN_WISH_LENGTH) {
    return {ok: false, error: 'Lütfen gökyüzüne bırakmadan önce kısa bir dilek yaz.'};
  }
  if (cleaned.length > MAX_WISH_LENGTH) {
    return {
      ok: false,
      error: `Dileğin en fazla ${MAX_WISH_LENGTH} karakter olabilir.`,
    };
  }
  return {ok: true, text: cleaned};
}

/**
 * Prepends a new wish immutably, preserving up to 12 wishes.
 */
export function addSavedWish(
  existing: readonly WishItem[],
  text: string,
  id: string,
  createdAtLabel: string,
): WishItem[] {
  const next: WishItem = {id, text, createdAt: createdAtLabel};
  return [next, ...existing].slice(0, 12);
}

/**
 * Removes a wish by ID without mutating the source array.
 */
export function removeSavedWish(existing: readonly WishItem[], id: string): WishItem[] {
  return existing.filter((item) => item.id !== id);
}

/**
 * Formats a subtle Turkish timestamp label (e.g., "31 Ara · 23:58").
 */
export function formatWishTimestamp(date: Date): string {
  const day = date.getDate();
  const months = [
    'Oca',
    'Şub',
    'Mar',
    'Nis',
    'May',
    'Haz',
    'Tem',
    'Ağu',
    'Eyl',
    'Eki',
    'Kas',
    'Ara',
  ];
  const month = months[date.getMonth()];
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${day} ${month} · ${hh}:${mm}`;
}
