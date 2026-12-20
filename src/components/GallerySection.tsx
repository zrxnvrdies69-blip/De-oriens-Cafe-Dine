import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from '../data/contentData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visibleItems.length]);

  const activeLightboxItem =
    lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className="relative border-t border-[#F7EBDD]/10 bg-[#241711] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[650px]">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
              Gallery
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#F7EBDD] text-balance">
              Plated to Stop You Scrolling
            </h2>
            <p className="mt-3 text-sm text-[#CBB9A7]">
              {BRAND_CONFIG.representativePhotoNote}
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto border-b border-[#F7EBDD]/12 pb-4"
          role="tablist"
          aria-label="Gallery categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setSelectedCategory(category);
                  setLightboxIndex(null);
                }}
                className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#D7A65B] text-[#241711]'
                    : 'text-[#CBB9A7] hover:bg-[#F7EBDD]/6 hover:text-[#F7EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className={`group relative cursor-pointer overflow-hidden rounded-[6px] bg-[#35231B] text-left focus-visible:ring-2 focus-visible:ring-[#D7A65B] ${
                selectedCategory === 'All' ? item.spanClass : ''
              } min-h-[260px]`}
            >
              <ResilientImage
                src={item.image}
                alt={item.alt}
                objectPosition={item.imagePosition}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                fallbackTitle={item.title}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#160E0A]/90 via-[#160E0A]/25 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <div className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#241711]/70 text-[#F7EBDD] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[11px] font-medium tracking-[0.08em] text-[#D7A65B] uppercase">
                  {item.category}
                </p>
                <p className="font-editorial mt-1 text-lg font-semibold text-[#F7EBDD]">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120A07]/94 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-[1040px] flex-col overflow-hidden rounded-[6px] bg-[#241711] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#241711]/85 text-[#F7EBDD] transition-colors hover:bg-[#D7A65B] hover:text-[#241711]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] max-h-[70vh] w-full bg-[#1A100C]">
              <ResilientImage
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                objectPosition={activeLightboxItem.imagePosition}
                loading="eager"
                className="h-full w-full object-contain"
                fallbackTitle={activeLightboxItem.title}
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous gallery image"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    className="absolute top-1/2 left-4 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#241711]/80 text-[#F7EBDD] transition-colors hover:bg-[#D7A65B] hover:text-[#241711]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery image"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visibleItems.length)
                    }
                    className="absolute top-1/2 right-4 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#241711]/80 text-[#F7EBDD] transition-colors hover:bg-[#D7A65B] hover:text-[#241711]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-[#F7EBDD]/10 p-6 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-[0.08em] text-[#D7A65B] uppercase">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-editorial mt-1 text-xl font-semibold text-[#F7EBDD]">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#CBB9A7]">
                  {activeLightboxItem.caption}
                </p>
              </div>
              <span className="tabular-nums shrink-0 text-xs text-[#CBB9A7]">
                {lightboxIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
