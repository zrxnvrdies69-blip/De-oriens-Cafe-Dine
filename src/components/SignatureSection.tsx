import { ArrowUpRight } from 'lucide-react';
import type { MenuItem } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface SignatureSectionProps {
  items: MenuItem[];
  onViewCategory: (category: string) => void;
  onOrderDish: (dishName: string) => void;
}

export function SignatureSection({
  items,
  onViewCategory,
  onOrderDish,
}: SignatureSectionProps) {
  const signatureItems = items.filter((item) => item.isSignature).slice(0, 6);

  return (
    <section
      id="signature"
      className="relative bg-[#241711] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#F7EBDD]/12 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-[680px]">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
              Signature Selection
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#F7EBDD] text-balance">
              The Flavours You&apos;ll Love
            </h2>
            <p className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-[#CBB9A7] sm:text-base">
              From irresistible momos to comforting pasta, discover the dishes
              that make every visit special.
            </p>
          </div>
          <a
            href="#menu"
            className="group inline-flex shrink-0 items-center gap-2 self-start text-sm font-medium tracking-[0.03em] text-[#E8D4BC] transition-colors hover:text-[#D7A65B] lg:self-end"
          >
            <span>Explore menu highlights</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>

        {/* 3-Column Editorial Dish Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14">
          {signatureItems.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] bg-[#35231B]">
                <ResilientImage
                  src={dish.image}
                  alt={`Representative photograph of ${dish.name}`}
                  objectPosition={dish.imagePosition || 'center center'}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                  fallbackTitle={dish.name}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A100C]/50 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                />
              </div>

              {/* Clean unboxed metadata row (zero pills) */}
              <div className="mt-5 flex items-center justify-between gap-3 text-[12px] tracking-[0.06em] text-[#D7A65B] uppercase">
                <span>{dish.category}</span>
                <span className="tabular-nums text-[#CBB9A7]">
                  {dish.price ? dish.price : 'Price on request'}
                </span>
              </div>

              <h3 className="font-editorial mt-2 text-xl font-semibold text-[#F7EBDD] transition-colors group-hover:text-[#E8D4BC]">
                {dish.name}
              </h3>

              <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-[#CBB9A7]">
                {dish.description}
              </p>

              <div className="mt-5 flex items-center gap-6 border-t border-[#F7EBDD]/10 pt-4 text-[13px] font-medium">
                <button
                  type="button"
                  onClick={() => onOrderDish(dish.name)}
                  className="cursor-pointer whitespace-nowrap text-[#D7A65B] transition-colors hover:text-[#F7EBDD]"
                >
                  Order Now
                </button>
                <span aria-hidden="true" className="text-[#F7EBDD]/20">
                  ·
                </span>
                <button
                  type="button"
                  onClick={() => onViewCategory(dish.category)}
                  className="cursor-pointer whitespace-nowrap text-[#E8D4BC]/85 transition-colors hover:text-[#F7EBDD]"
                >
                  View Menu
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
