import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { HERO_SLIDES, type HeroSlide } from '../data/heroSlides';
import { ResilientImage } from './ResilientImage';

interface HeroSliderProps {
  onSlideToneChange: (tone: 'light' | 'dark') => void;
  onExploreCategory: (category: string) => void;
  onOpenOrder: () => void;
}

const TRANSITION_MS = 950;
const AUTOPLAY_MS = 5000;
const RESUME_AFTER_MS = 7000;

function CulinaryGarnish({
  color,
  secondary,
}: {
  color: string;
  secondary: string;
}) {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle floating spice & herb line motifs — restrained editorial accents */}
      <svg
        viewBox="0 0 120 120"
        className="animate-garnish-a absolute top-[18%] left-[7%] hidden h-16 w-16 opacity-30 md:block lg:h-24 lg:w-24"
        fill="none"
      >
        <path
          d="M20 92C28 50 58 24 98 18C90 58 64 84 20 92Z"
          stroke={color}
          strokeWidth="1.2"
        />
        <path
          d="M24 88L92 22"
          stroke={color}
          strokeWidth="0.9"
          strokeOpacity="0.6"
        />
      </svg>

      <svg
        viewBox="0 0 100 100"
        className="animate-garnish-b absolute right-[8%] top-[24%] hidden h-14 w-14 opacity-25 md:block lg:h-20 lg:w-20"
        fill="none"
      >
        <circle cx="50" cy="50" r="38" stroke={secondary} strokeWidth="0.9" strokeDasharray="3 7" />
        <ellipse cx="50" cy="22" rx="3" ry="6" fill={color} fillOpacity="0.45" />
        <ellipse cx="78" cy="56" rx="3" ry="5.5" transform="rotate(35 78 56)" fill={color} fillOpacity="0.35" />
      </svg>

      <svg
        viewBox="0 0 140 80"
        className="animate-garnish-b absolute bottom-[22%] left-[10%] hidden h-12 w-24 opacity-22 lg:block"
        fill="none"
      >
        <ellipse cx="24" cy="40" rx="4" ry="8" transform="rotate(-24 24 40)" fill={color} fillOpacity="0.55" />
        <ellipse cx="62" cy="26" rx="3" ry="6.5" transform="rotate(18 62 26)" fill={secondary} fillOpacity="0.4" />
        <ellipse cx="98" cy="50" rx="3.5" ry="7" transform="rotate(-40 98 50)" fill={color} fillOpacity="0.45" />
      </svg>

      <svg
        viewBox="0 0 110 110"
        className="animate-garnish-a absolute right-[11%] bottom-[24%] hidden h-20 w-20 opacity-24 lg:block"
        fill="none"
      >
        <path
          d="M16 54C36 22 72 20 94 48C74 78 38 82 16 54Z"
          stroke={secondary}
          strokeWidth="1"
        />
        <circle cx="55" cy="50" r="6" stroke={color} strokeWidth="1" />
      </svg>
    </div>
  );
}

function SlideStage({
  slide,
  pointerOffset,
  animationClass,
  dishAnimClass,
  titleAnimClass,
  copyAnimClass,
  onExplore,
  onOpenOrder,
  isPrimary,
}: {
  slide: HeroSlide;
  pointerOffset: { x: number; y: number };
  animationClass?: string;
  dishAnimClass?: string;
  titleAnimClass?: string;
  copyAnimClass?: string;
  onExplore: () => void;
  onOpenOrder: () => void;
  isPrimary: boolean;
}) {
  const isDarkText = slide.textTone === 'dark';

  const headingColor = isDarkText ? 'text-[#241711]' : 'text-[#F7EBDD]';
  const sublineColor = isDarkText ? 'text-[#35231B]/90' : 'text-[#F7EBDD]/88';
  const metaColor = isDarkText ? 'text-[#4E3426]' : 'text-[#E8D4BC]/82';
  const borderHairline = isDarkText ? 'border-[#241711]/15' : 'border-[#F7EBDD]/16';

  return (
    <div
      className={`absolute inset-0 flex flex-col justify-between overflow-hidden ${animationClass || ''}`}
      style={{
        backgroundColor: slide.backgroundHex,
        backgroundImage: `radial-gradient(ellipse 68% 58% at 50% 48%, ${slide.glowHex} 0%, transparent 72%)`,
      }}
    >
      {/* Subtle tonal band for architectural depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%]"
        style={{
          background: isDarkText
            ? 'linear-gradient(to top, rgba(36,23,17,0.08), transparent)'
            : 'linear-gradient(to top, rgba(20,12,9,0.45), transparent)',
        }}
      />

      <CulinaryGarnish
        color={slide.garnishColor}
        secondary={slide.secondaryGarnishColor}
      />

      {/* Main Centered Composition */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col items-center justify-center px-5 pt-[76px] pb-[112px] sm:px-8 lg:px-12 lg:pt-[84px] lg:pb-[116px]">
        {/* Quiet top editorial identity line */}
        <p
          className={`mb-2 text-center text-[12px] font-medium tracking-[0.14em] uppercase sm:mb-3 sm:text-[13px] ${metaColor} ${copyAnimClass || ''}`}
        >
          {BRAND_CONFIG.supportingTagline}
        </p>

        {/* Oversized Category Typography + Prominent Central Food Frame */}
        <div className="relative flex w-full flex-col items-center justify-center">
          {/* Oversized background category word */}
          <div
            className={`pointer-events-none select-none text-center ${titleAnimClass || ''}`}
            style={{
              transform: `translate3d(${pointerOffset.x * -14}px, ${pointerOffset.y * -8}px, 0)`,
              transition: 'transform 350ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {isPrimary ? (
              <h1
                className={`font-sans text-[clamp(3.6rem,14.5vw,11.5rem)] leading-[0.86] font-bold tracking-[0.06em] ${headingColor}`}
              >
                {slide.headline}
              </h1>
            ) : (
              <span
                aria-hidden="true"
                className={`block font-sans text-[clamp(3.6rem,14.5vw,11.5rem)] leading-[0.86] font-bold tracking-[0.06em] ${headingColor}`}
              >
                {slide.headline}
              </span>
            )}
          </div>

          {/* Central Hero Dish Photograph occupying ~38-45% of visual area */}
          <div
            className={`relative z-20 -mt-5 w-[86%] max-w-[560px] sm:-mt-9 sm:w-[70%] md:w-[58%] lg:-mt-12 lg:w-[44%] lg:max-w-[610px] ${dishAnimClass || ''}`}
            style={{
              transform: `translate3d(${pointerOffset.x * 16}px, ${pointerOffset.y * 10}px, 0)`,
              transition: 'transform 300ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.58)]">
              <ResilientImage
                src={slide.image}
                alt={slide.imageAlt}
                objectPosition={slide.imagePosition}
                loading={slide.id === 'momos' ? 'eager' : 'lazy'}
                decoding={slide.id === 'momos' ? 'sync' : 'async'}
                fetchPriority={slide.id === 'momos' ? 'high' : 'auto'}
                fallbackTitle={slide.headline}
                className="h-full w-full object-cover"
              />
              {/* Subtle vignette to anchor dish inside editorial frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
              />
            </div>
            {/* Soft grounded contact shadow */}
            <div
              aria-hidden="true"
              className="mx-auto -mt-3 h-6 w-[84%] rounded-full bg-black/35 blur-xl"
            />
          </div>
        </div>

        {/* Supporting Copy & Featured Dishes */}
        <div
          className={`relative z-20 mt-4 flex max-w-[680px] flex-col items-center text-center sm:mt-5 ${copyAnimClass || ''}`}
        >
          <p
            className={`font-editorial text-[clamp(1.2rem,2.4vw,1.7rem)] leading-snug font-semibold text-balance ${sublineColor}`}
          >
            {slide.subline}
          </p>

          <p
            className={`mt-2.5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[12.5px] font-medium tracking-[0.02em] sm:text-[13.5px] ${metaColor}`}
          >
            {slide.featuredDishes.map((dish, idx) => (
              <span key={dish} className="inline-flex items-center gap-2.5">
                {idx > 0 && (
                  <span aria-hidden="true" className="opacity-45">
                    ·
                  </span>
                )}
                <span>{dish}</span>
              </span>
            ))}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3.5 sm:hidden">
            <button
              type="button"
              onClick={onExplore}
              className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-sm px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                isDarkText
                  ? 'bg-[#241711] text-[#F7EBDD]'
                  : 'bg-[#D7A65B] text-[#241711]'
              }`}
            >
              Explore Menu
            </button>
            <button
              type="button"
              onClick={onOpenOrder}
              className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-sm border px-5 py-2.5 text-xs font-semibold tracking-[0.06em] uppercase transition-colors ${borderHairline} ${headingColor}`}
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSlider({
  onSlideToneChange,
  onExploreCategory,
  onOpenOrder,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [tabHidden, setTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const transitionTimer = useRef<number | null>(null);
  const resumeTimer = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const activeSlide = HERO_SLIDES[activeIndex];
  const isDarkText = activeSlide.textTone === 'dark';

  useEffect(() => {
    onSlideToneChange(activeSlide.textTone);
  }, [activeSlide.textTone, onSlideToneChange]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const scheduleAutoResume = useCallback(() => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    setIsPaused(true);
    resumeTimer.current = window.setTimeout(() => {
      setIsPaused(false);
      setProgressKey((k) => k + 1);
    }, RESUME_AFTER_MS);
  }, []);

  const goToSlide = useCallback(
    (targetIndex: number, dir?: 'forward' | 'backward', userInitiated = false) => {
      const normalized = (targetIndex + HERO_SLIDES.length) % HERO_SLIDES.length;
      if (isTransitioning || normalized === activeIndex) return;

      const resolvedDir =
        dir ?? (normalized > activeIndex ? 'forward' : 'backward');

      setDirection(resolvedDir);
      setPrevIndex(activeIndex);
      setActiveIndex(normalized);
      setProgressKey((k) => k + 1);

      if (reducedMotion) {
        setPrevIndex(null);
        setIsTransitioning(false);
      } else {
        setIsTransitioning(true);
        if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
        transitionTimer.current = window.setTimeout(() => {
          setPrevIndex(null);
          setIsTransitioning(false);
        }, TRANSITION_MS);
      }

      if (userInitiated) {
        scheduleAutoResume();
      }
    },
    [activeIndex, isTransitioning, reducedMotion, scheduleAutoResume]
  );

  const goNext = useCallback(
    (userInitiated = false) => goToSlide(activeIndex + 1, 'forward', userInitiated),
    [activeIndex, goToSlide]
  );

  const goPrev = useCallback(
    (userInitiated = false) => goToSlide(activeIndex - 1, 'backward', userInitiated),
    [activeIndex, goToSlide]
  );

  // Autoplay interval respecting pause, visibility, and reduced motion
  useEffect(() => {
    if (isPaused || tabHidden || isTransitioning) return;
    const timer = window.setTimeout(() => {
      goNext(false);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, tabHidden, isTransitioning, goNext]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        goNext(true);
      } else if (e.key === 'ArrowLeft') {
        goPrev(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) window.clearTimeout(transitionTimer.current);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointerOffset({ x, y });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goNext(true);
      else goPrev(true);
    }
  };

  const togglePause = () => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    setIsPaused((prev) => {
      if (prev) setProgressKey((k) => k + 1);
      return !prev;
    });
  };

  const controlText = isDarkText ? 'text-[#241711]' : 'text-[#F7EBDD]';
  const controlMuted = isDarkText ? 'text-[#35231B]/75' : 'text-[#E8D4BC]/80';
  const controlBorder = isDarkText
    ? 'border-[#241711]/25 hover:border-[#241711]'
    : 'border-[#F7EBDD]/28 hover:border-[#D7A65B] hover:text-[#D7A65B]';

  return (
    <section
      id="home"
      aria-label="Signature food categories"
      aria-roledescription="carousel"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setPointerOffset({ x: 0, y: 0 })}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative min-h-[100svh] w-full overflow-hidden"
    >
      {/* Outgoing Slide Layer */}
      {prevIndex !== null && (
        <SlideStage
          key={`prev-${HERO_SLIDES[prevIndex].id}`}
          slide={HERO_SLIDES[prevIndex]}
          pointerOffset={{ x: 0, y: 0 }}
          animationClass={
            direction === 'forward' ? 'hero-out-forward' : 'hero-out-backward'
          }
          onExplore={() => onExploreCategory(HERO_SLIDES[prevIndex].menuCategory)}
          onOpenOrder={onOpenOrder}
          isPrimary={false}
        />
      )}

      {/* Active / Incoming Slide Layer with Panel Wipe */}
      <SlideStage
        key={`active-${activeSlide.id}`}
        slide={activeSlide}
        pointerOffset={pointerOffset}
        animationClass={
          prevIndex !== null
            ? direction === 'forward'
              ? 'hero-wipe-forward z-10'
              : 'hero-wipe-backward z-10'
            : 'z-10'
        }
        dishAnimClass={
          prevIndex !== null
            ? direction === 'forward'
              ? 'hero-dish-forward'
              : 'hero-dish-backward'
            : ''
        }
        titleAnimClass={
          prevIndex !== null
            ? direction === 'forward'
              ? 'hero-title-forward'
              : 'hero-title-backward'
            : ''
        }
        copyAnimClass={prevIndex !== null ? 'hero-copy-in' : ''}
        onExplore={() => onExploreCategory(activeSlide.menuCategory)}
        onOpenOrder={onOpenOrder}
        isPrimary={true}
      />

      {/* Bottom Controls Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30">
        <div className="mx-auto flex max-w-[1440px] items-end justify-between gap-4 px-5 pb-6 sm:px-8 sm:pb-8 lg:px-12">
          {/* Bottom Left: Prev Arrow + Slide Counter */}
          <div className="pointer-events-auto flex items-center gap-3">
            <button
              type="button"
              onClick={() => goPrev(true)}
              aria-label="Previous food category"
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${controlBorder} ${controlText}`}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <span
              className={`tabular-nums hidden text-xs font-medium tracking-[0.12em] sm:inline ${controlMuted}`}
            >
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(HERO_SLIDES.length).padStart(2, '0')}
            </span>
          </div>

          {/* Bottom Center: Explore Menu + Category Indicators */}
          <div className="pointer-events-auto flex flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-2 sm:gap-3" role="tablist" aria-label="Food categories">
              {HERO_SLIDES.map((slide, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${slide.navLabel} slide`}
                    onClick={() => goToSlide(index, undefined, true)}
                    className="group flex min-h-[32px] cursor-pointer flex-col items-center justify-center gap-1.5 px-1 sm:px-2"
                  >
                    <span
                      className={`hidden text-[11px] font-medium tracking-[0.1em] uppercase transition-opacity sm:block ${controlText} ${
                        isActive ? 'opacity-100' : 'opacity-50 group-hover:opacity-85'
                      }`}
                    >
                      {slide.navLabel}
                    </span>
                    <span
                      className={`relative block h-[2px] overflow-hidden transition-[width] duration-300 ${
                        isActive ? 'w-9 sm:w-14' : 'w-5 sm:w-8'
                      } ${isDarkText ? 'bg-[#241711]/20' : 'bg-[#F7EBDD]/28'}`}
                    >
                      {isActive && (
                        <span
                          key={progressKey}
                          className={`absolute inset-0 ${
                            isDarkText ? 'bg-[#8F432D]' : 'bg-[#D7A65B]'
                          } ${
                            !isPaused && !tabHidden && !reducedMotion
                              ? 'animate-progress-5s'
                              : ''
                          }`}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => onExploreCategory(activeSlide.menuCategory)}
              className={`group hidden cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase transition-colors sm:inline-flex ${controlText} hover:opacity-80`}
            >
              <span>Explore Menu</span>
              <ArrowDown
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </button>
            <p className={`hidden text-[12px] tracking-[0.02em] sm:block ${controlMuted}`}>
              Discover the flavours of De&apos;Oriens.
            </p>
          </div>

          {/* Bottom Right: Play/Pause + Next Arrow */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={togglePause}
              aria-label={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${controlBorder} ${controlText}`}
            >
              {isPaused ? (
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => goNext(true)}
              aria-label="Next food category"
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-200 ${controlBorder} ${controlText}`}
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
