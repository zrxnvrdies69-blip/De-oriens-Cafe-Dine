import { ClipboardList, Pencil, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { MENU_CATEGORIES, type MenuItem } from '../data/menuData';
import { ResilientImage } from './ResilientImage';

interface MenuSectionProps {
  items: MenuItem[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOrderDish: (dishName?: string) => void;
  onOpenManager: () => void;
  onOpenOrders: () => void;
}

export function MenuSection({
  items,
  selectedCategory,
  onSelectCategory,
  onOrderDish,
  onOpenManager,
  onOpenOrders,
}: MenuSectionProps) {
  const filterOptions = ['All Highlights', ...MENU_CATEGORIES];

  const visibleItems =
    selectedCategory === 'All Highlights'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="menu"
      className="relative border-t border-[#F7EBDD]/10 bg-[#2C1D16] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Heading Row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[700px]">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
              Our Menu Highlights
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#F7EBDD] text-balance">
              Crafted for Every Craving
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-[#CBB9A7] sm:text-base">
              These are the signature dishes and menu highlights supplied from
              the business listing—not the complete menu. Call us or confirm
              availability when placing your order.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenOrders}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-sm border border-[#F7EBDD]/20 px-4 py-2 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
            >
              <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
              Kitchen Orders
            </button>
            <button
              type="button"
              onClick={onOpenManager}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-sm border border-[#F7EBDD]/20 px-4 py-2 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              Edit Menu
            </button>
            <button
              type="button"
              onClick={() => onOrderDish()}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-sm bg-[#D7A65B] px-5 py-2 text-[13px] font-semibold tracking-[0.03em] text-[#241711] transition-colors hover:bg-[#E8D4BC]"
            >
              View Full Menu &amp; Order
            </button>
          </div>
        </div>

        {/* Category Segmented Controls */}
        <div
          className="mt-10 flex items-center gap-2 overflow-x-auto border-b border-[#F7EBDD]/12 pb-4"
          role="tablist"
          aria-label="Filter menu highlights by category"
        >
          {filterOptions.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-4 py-2 text-[13px] font-medium tracking-[0.02em] transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#D7A65B] text-[#241711]'
                    : 'bg-transparent text-[#CBB9A7] hover:bg-[#F7EBDD]/6 hover:text-[#F7EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Menu Highlight Ledger Grid */}
        <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
          {visibleItems.map((item) => (
            <div
              key={item.id}
              className={`group flex items-start gap-4 border-b border-[#F7EBDD]/10 py-5 sm:gap-5 ${
                item.available ? '' : 'opacity-55'
              }`}
            >
              <div className="h-20 w-24 shrink-0 overflow-hidden rounded-[4px] bg-[#35231B] sm:h-24 sm:w-28">
                <ResilientImage
                  src={item.image}
                  alt={`Representative photo of ${item.name}`}
                  objectPosition={item.imagePosition || 'center center'}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  fallbackTitle={item.name}
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="font-editorial text-[18px] font-semibold text-[#F7EBDD] sm:text-[19px]">
                    {item.name}
                  </h3>
                  <span className="tabular-nums shrink-0 text-[13px] font-medium text-[#D7A65B]">
                    {item.price ? item.price : 'Price TBC'}
                  </span>
                </div>

                <p className="mt-1 text-[12px] tracking-[0.04em] text-[#CBB9A7]/80">
                  {item.category}
                  {item.dietaryNote ? ` · ${item.dietaryNote}` : ''}
                  {!item.available ? ' · Currently unavailable' : ''}
                </p>

                <p className="mt-2 text-[13.5px] leading-relaxed text-[#CBB9A7]">
                  {item.description}
                </p>

                {item.available && (
                  <button
                    type="button"
                    onClick={() => onOrderDish(item.name)}
                    className="mt-2.5 cursor-pointer text-[12.5px] font-medium text-[#E8D4BC] underline decoration-[#D7A65B]/45 underline-offset-4 transition-colors hover:text-[#D7A65B]"
                  >
                    Ask to order
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note & Direct Call */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border border-[#F7EBDD]/12 bg-[#241711] p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-[#F7EBDD]">
              Reported price range: {BRAND_CONFIG.priceRange}
            </p>
            <p className="mt-1 text-[13px] text-[#CBB9A7]">
              Confirm current pricing and full dish availability directly with
              the kitchen. {BRAND_CONFIG.representativePhotoNote}
            </p>
          </div>
          <a
            href={BRAND_CONFIG.phoneHref}
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-sm border border-[#D7A65B]/60 px-5 py-2.5 text-[13px] font-semibold text-[#D7A65B] transition-colors hover:bg-[#D7A65B] hover:text-[#241711]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {BRAND_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
