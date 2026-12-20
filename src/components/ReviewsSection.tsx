import { ExternalLink, Star } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import { REVIEW_THEMES } from '../data/contentData';

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative bg-[#35231B] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Rating Summary Anchor */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
              Guest Impressions
            </p>
            <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#F7EBDD] text-balance">
              Loved by Food Lovers
            </h2>

            <div className="mt-8 border-y border-[#F7EBDD]/14 py-7">
              <div className="flex items-baseline gap-3">
                <span className="font-editorial tabular-nums text-[clamp(3.2rem,5vw,4.5rem)] leading-none font-bold text-[#F7EBDD]">
                  {BRAND_CONFIG.googleRating.score}
                </span>
                <span className="tabular-nums text-xl font-medium text-[#CBB9A7]">
                  / {BRAND_CONFIG.googleRating.outOf}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1" aria-label="4.6 out of 5 stars">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={`h-4 w-4 ${
                      starIdx < 4
                        ? 'fill-[#D7A65B] text-[#D7A65B]'
                        : 'fill-[#D7A65B]/55 text-[#D7A65B]'
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>

              <p className="tabular-nums mt-3 text-sm font-medium text-[#E8D4BC]">
                Based on {BRAND_CONFIG.googleRating.reviewCount} Google reviews
              </p>
              <p className="mt-1 text-xs text-[#CBB9A7]">
                {BRAND_CONFIG.googleRating.note}
              </p>
            </div>

            <a
              href={BRAND_CONFIG.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-sm border border-[#D7A65B] px-6 py-3 text-[13px] font-semibold tracking-[0.06em] text-[#D7A65B] uppercase transition-colors hover:bg-[#D7A65B] hover:text-[#241711]"
            >
              <span>Read Customer Reviews</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Right Review Themes (Zero Fabricated Testimonials) */}
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7">
            {REVIEW_THEMES.map((theme) => (
              <article
                key={theme.id}
                className="flex flex-col justify-between border border-[#F7EBDD]/12 bg-[#2A1B15] p-6 sm:p-7"
              >
                <div>
                  <h3 className="font-editorial text-xl font-semibold text-[#F7EBDD]">
                    {theme.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#E8D4BC]/90">
                    {theme.excerpt}
                  </p>
                </div>
                <p className="mt-6 border-t border-[#F7EBDD]/10 pt-3.5 text-[12px] text-[#CBB9A7]">
                  {theme.attribution}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
