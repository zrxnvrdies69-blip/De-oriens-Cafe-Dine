import { Flame, HeartHandshake, PhoneCall, UtensilsCrossed } from 'lucide-react';
import { BRAND_CONFIG, IMAGE_ASSETS } from '../data/brandConfig';
import { WHY_CHOOSE_POINTS } from '../data/contentData';
import { ResilientImage } from './ResilientImage';

interface AboutAndWhySectionProps {
  onOpenOrder: () => void;
}

const ICON_MAP = {
  food: UtensilsCrossed,
  variety: Flame,
  experience: HeartHandshake,
  ordering: PhoneCall,
} as const;

export function AboutAndWhySection({ onOpenOrder }: AboutAndWhySectionProps) {
  return (
    <section
      id="about"
      className="relative bg-[#F7EBDD] text-[#241711] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Two-Column Editorial About Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8F432D] uppercase">
              About De&apos;Oriens
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.12] font-bold text-[#241711] text-balance">
              More Than Just Food. It&apos;s an Experience.
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-[#3E2A20] sm:text-[15.5px]">
              <p>
                At De&apos;Oriens Cafe &amp; Dine, we believe great food brings
                people together. From our much-loved momos and flavour-packed
                Chinese favourites to comforting pasta and refreshing beverages,
                every dish is an opportunity to enjoy something special.
              </p>
              <p>
                Now operating as a cloud kitchen inside{' '}
                <strong className="font-semibold text-[#241711]">
                  {BRAND_CONFIG.associatedVenue}
                </strong>
                , De&apos;Oriens continues its food journey with the flavours
                and favourites that food lovers know and enjoy.
              </p>
              <p>
                Whether you&apos;re craving something crispy, creamy, spicy, or
                refreshing, discover your next favourite with De&apos;Oriens.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#241711]/14 pt-6">
              <button
                type="button"
                onClick={onOpenOrder}
                className="min-h-[46px] cursor-pointer whitespace-nowrap rounded-sm bg-[#241711] px-6 py-3 text-[13px] font-semibold tracking-[0.06em] text-[#F7EBDD] uppercase transition-colors hover:bg-[#8F432D]"
              >
                Order Your Favourites
              </button>
              <a
                href="#contact"
                className="min-h-[46px] inline-flex items-center whitespace-nowrap px-2 text-[13.5px] font-semibold text-[#241711] underline decoration-[#8F432D]/50 underline-offset-4 transition-colors hover:text-[#8F432D]"
              >
                Location &amp; Hours Info
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-[6px] bg-[#241711] shadow-[0_24px_60px_-24px_rgba(36,23,17,0.35)]">
              <ResilientImage
                src={IMAGE_ASSETS.aboutKitchen}
                alt="Representative contemporary cafe kitchen and espresso bar interior"
                objectPosition="50% 45%"
                className="h-full w-full object-cover lg:h-full"
                fallbackTitle="DE' Indies Downtown Kitchen"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A100C]/80 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#F7EBDD]">
                <p className="text-xs font-medium tracking-[0.1em] text-[#D7A65B] uppercase">
                  Current Operating Model
                </p>
                <p className="mt-1 text-sm font-medium">
                  {BRAND_CONFIG.name} — {BRAND_CONFIG.currentIdentity}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Choose De'Oriens Four-Point Feature Row */}
        <div className="mt-20 border-t border-[#241711]/14 pt-16 sm:mt-24">
          <div className="max-w-[540px]">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#8F432D] uppercase">
              Why Choose De&apos;Oriens
            </p>
            <h3 className="font-editorial mt-2 text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight font-bold text-[#241711] text-balance">
              Thoughtful Food, Every Order
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_POINTS.map((point) => {
              const Icon = ICON_MAP[point.icon];
              return (
                <div
                  key={point.index}
                  className="group border-t border-[#241711]/16 pt-6 transition-colors hover:border-[#8F432D]"
                >
                  <div className="flex items-center justify-between text-[#8F432D]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    <span className="tabular-nums text-xs font-semibold tracking-[0.12em] text-[#6B4E3D]">
                      {point.index}
                    </span>
                  </div>
                  <h4 className="mt-5 text-[17px] font-semibold text-[#241711]">
                    {point.title}
                  </h4>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-[#4B3529]">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
