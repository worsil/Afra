import {ArrowDown} from 'lucide-react';
import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  CelebrationCanvas,
  type CelebrationCanvasHandle,
} from './components/CelebrationCanvas';
import {CelebrationEditorial} from './components/CelebrationEditorial';
import {GiftBoxStage} from './components/GiftBoxStage';
import {MidnightButton} from './components/MidnightButton';
import {WishLanternSection} from './components/WishLanternSection';
import {SKY_WORDS} from './data/afraContent';
import {
  computeCountdownParts,
  getNextNewYearTarget,
} from './utils/newYear';

export default function App() {
  const canvasRef = useRef<CelebrationCanvasHandle | null>(null);
  const giftBoxRef = useRef<HTMLDivElement | null>(null);
  const targetDate = useMemo(() => getNextNewYearTarget(new Date()), []);
  const autoBurstedRef = useRef(false);

  const [now, setNow] = useState<Date>(() => new Date());
  const [isBoxOpen, setIsBoxOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('autostart') === '1';
  });
  const [burstCount, setBurstCount] = useState(0);
  const [paperAnimKey, setPaperAnimKey] = useState(1);
  const [skyBurstKey, setSkyBurstKey] = useState(0);

  const countdown = useMemo(
    () => computeCountdownParts(now, targetDate),
    [now, targetDate],
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (countdown.isReached && !autoBurstedRef.current && isBoxOpen) {
      autoBurstedRef.current = true;
      canvasRef.current?.fireGrandBurst();
    }
  }, [countdown.isReached, isBoxOpen]);

  useEffect(() => {
    if (isBoxOpen && burstCount === 0) {
      const id = window.setTimeout(() => {
        const rect = giftBoxRef.current?.getBoundingClientRect();
        const x = rect ? rect.left + rect.width / 2 : undefined;
        const y = rect ? rect.top + rect.height * 0.55 : undefined;
        canvasRef.current?.fireGrandBurst(x, y);
        setBurstCount(1);
        setSkyBurstKey(1);
      }, 240);
      return () => window.clearTimeout(id);
    }
    return undefined;
  }, [isBoxOpen, burstCount]);

  const fireFromBox = useCallback((originX?: number, originY?: number) => {
    if (originX !== undefined && originY !== undefined) {
      canvasRef.current?.fireGrandBurst(originX, originY);
      return;
    }
    const rect = giftBoxRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : undefined;
    const y = rect ? rect.top + rect.height * 0.55 : undefined;
    canvasRef.current?.fireGrandBurst(x, y);
  }, []);

  const handleOpenOrReplay = useCallback(
    (originX?: number, originY?: number) => {
      setIsBoxOpen(true);
      setBurstCount((c) => c + 1);
      setPaperAnimKey((k) => k + 1);
      setSkyBurstKey((k) => k + 1);
      autoBurstedRef.current = true;

      fireFromBox(originX, originY);
    },
    [fireFromBox],
  );

  const handleLaunchWish = useCallback((text: string) => {
    canvasRef.current?.launchLantern(text);
  }, []);

  const showDays = Number(countdown.days) > 0;
  const clockUnits = showDays
    ? [
        {value: countdown.days, label: 'Gün'},
        {value: countdown.hours, label: 'Saat'},
        {value: countdown.minutes, label: 'Dakika'},
        {value: countdown.seconds, label: 'Saniye'},
      ]
    : [
        {value: countdown.hours, label: 'Saat'},
        {value: countdown.minutes, label: 'Dakika'},
        {value: countdown.seconds, label: 'Saniye'},
      ];

  return (
    <div
      data-state={isBoxOpen ? 'opened' : 'closed'}
      className="relative min-h-screen overflow-x-clip bg-[#080B1A] text-[#F1F5FF]"
    >
      {/* Full-viewport purple & blue confetti, stardust, and wish lantern canvas */}
      <CelebrationCanvas ref={canvasRef} />

      {/* Minimal Header */}
      <header className="fixed inset-x-0 top-0 z-20 border-b border-[#93C5FD]/12 bg-[#080B1A]/80 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#giris"
            className="shrink-0 whitespace-nowrap font-serif text-xl font-medium tracking-[0.06em] text-[#F1F5FF] transition-colors hover:text-[#93C5FD] focus-visible:outline-2 focus-visible:outline-[#60A5FA]"
          >
            Afra
          </a>

          {isBoxOpen ? (
            <nav
              aria-label="Sayfa bölümleri"
              className="flex items-center gap-6 text-xs tracking-[0.08em] text-[#AEB9D8]"
            >
              <a
                href="#giris"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F1F5FF]"
              >
                Kutu
              </a>
              <a
                href="#afra"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F1F5FF]"
              >
                Afra
              </a>
              <a
                href="#dilekler"
                className="shrink-0 whitespace-nowrap transition-colors hover:text-[#F1F5FF]"
              >
                Dilekler
              </a>
            </nav>
          ) : null}
        </div>
      </header>

      <main className="relative z-10">
        {/* Opening Stage: Countdown + Animated Gift Box + "Kutuyu Aç" */}
        <section
          id="giris"
          className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-16 pt-24 text-center"
        >
          {/* Floating praise words scoped strictly to the gift-box stage */}
          {skyBurstKey > 0 ? (
            <div
              key={skyBurstKey}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden md:block"
            >
              {SKY_WORDS.map((item) => (
                <span
                  key={item.text}
                  style={{
                    left: item.left,
                    top: item.top,
                    animationDelay: item.delay,
                  }}
                  className="sky-word-anim absolute font-serif text-3xl italic text-[#C4B5FD]/85 drop-shadow-[0_6px_18px_rgba(96,165,250,0.45)] lg:text-4xl"
                >
                  {item.text}
                </span>
              ))}
            </div>
          ) : null}
          <p className="reveal-stage text-xs tracking-[0.16em] text-[#93C5FD]">
            31 Aralık {targetDate.getFullYear() - 1}{' '}
            <span aria-hidden="true" className="mx-1.5 text-[#A78BFA]">
              ·
            </span>{' '}
            {targetDate.getFullYear()}’ye Doğru
          </p>

          <h1 className="reveal-stage mt-4 max-w-3xl font-serif text-[clamp(2.5rem,6.5vw,4.85rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#F1F5FF] [text-wrap:balance]">
            {isBoxOpen ? (
              <>
                Yeni Yılın Kutlu Olsun,{' '}
                <span className="bg-gradient-to-r from-[#C4B5FD] to-[#93C5FD] bg-clip-text italic text-transparent">
                  Afra
                </span>
              </>
            ) : (
              <>
                Yeni Yıl Sürprizi,{' '}
                <span className="bg-gradient-to-r from-[#C4B5FD] to-[#93C5FD] bg-clip-text italic text-transparent">
                  Afra
                </span>
              </>
            )}
          </h1>

          {/* Compact Tabular Countdown Clock */}
          <div
            aria-label="Yeni yıla kalan süre"
            className="reveal-stage-delayed mt-6 mb-5 flex items-start justify-center gap-4 border-y border-[#93C5FD]/18 px-5 py-4 sm:gap-8 sm:px-9"
          >
            {clockUnits.map((unit, idx) => (
              <div key={unit.label} className="flex items-start gap-4 sm:gap-8">
                <div className="flex min-w-[52px] flex-col items-center sm:min-w-[70px]">
                  <span className="tabular-lining font-serif text-[clamp(2rem,4.5vw,3.1rem)] font-medium leading-none text-[#F1F5FF]">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 text-[10px] tracking-[0.14em] text-[#AEB9D8]">
                    {unit.label}
                  </span>
                </div>
                {idx < clockUnits.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="pt-0.5 font-serif text-2xl text-[#A78BFA]/55 sm:text-4xl"
                  >
                    :
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          {/* Centerpiece Animated Purple-Blue Gift Box with Gliding "Afra" Paper */}
          <div className="my-3 flex w-full justify-center">
            <GiftBoxStage
              ref={giftBoxRef}
              isOpen={isBoxOpen}
              paperAnimKey={paperAnimKey}
              onBoxClick={handleOpenOrReplay}
            />
          </div>

          {/* Button: Strictly "Kutuyu Aç" before opening! */}
          <div className="reveal-stage-delayed mt-5">
            <MidnightButton
              label={isBoxOpen ? 'Bir Daha Patlat' : 'Kutuyu Aç'}
              ariaLabel={isBoxOpen ? 'Konfetileri tekrar patlat' : 'Kutuyu Aç'}
              isMidnightReached={countdown.isReached || !isBoxOpen}
              onCelebrate={handleOpenOrReplay}
            />
          </div>

          {isBoxOpen ? (
            <a
              href="#afra"
              className="mt-9 inline-flex items-center gap-2 text-xs tracking-[0.1em] text-[#93C5FD] transition-opacity hover:opacity-80"
            >
              <span>Aşağı kaydır</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </section>

        {/* Bottom Praise Section: Güzelliği · Komikliği · Tatlılığı · Enerjisi */}
        {isBoxOpen ? (
          <div className="border-t border-[#93C5FD]/15 pb-12 pt-10">
            <CelebrationEditorial />
            <WishLanternSection onLaunchWish={handleLaunchWish} />
          </div>
        ) : null}
      </main>

      <footer className="relative z-10 border-t border-[#93C5FD]/12 px-6 py-10 text-center">
        <p className="font-serif text-base italic text-[#AEB9D8]">
          Afra · 2027
        </p>
      </footer>
    </div>
  );
}
