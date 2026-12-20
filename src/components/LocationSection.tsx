import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';

interface LocationSectionProps {
  onOpenOrder: () => void;
}

export function LocationSection({ onOpenOrder }: LocationSectionProps) {
  const [copied, setCopied] = useState<'phone' | 'address' | null>(null);

  const handleCopy = async (value: string, type: 'phone' | 'address') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#F7EBDD]/10 bg-[#2C1D16] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Business Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
                Location &amp; Contact
              </p>
              <h2 className="font-editorial mt-3 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-[#F7EBDD] text-balance">
                Find Your De&apos;Oriens
              </h2>

              <div className="mt-6 border border-[#D7A65B]/30 bg-[#241711] p-5">
                <p className="text-sm font-semibold text-[#F7EBDD]">
                  {BRAND_CONFIG.name}
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#E8D4BC]/90">
                  Now operating as a cloud kitchen inside{' '}
                  <strong className="font-semibold text-[#D7A65B]">
                    {BRAND_CONFIG.associatedVenue}
                  </strong>
                  . Standalone dine-in facilities are not advertised as a
                  confirmed current service.
                </p>
              </div>

              <dl className="mt-8 space-y-6 border-t border-[#F7EBDD]/12 pt-6">
                <div>
                  <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[#D7A65B] uppercase">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    Address
                  </dt>
                  <dd className="mt-2 flex items-start justify-between gap-3 text-[14.5px] leading-relaxed text-[#E8D4BC]">
                    <span>{BRAND_CONFIG.addressFull}</span>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(BRAND_CONFIG.addressFull, 'address')
                      }
                      aria-label="Copy address"
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#F7EBDD]/15 text-[#CBB9A7] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
                    >
                      {copied === 'address' ? (
                        <Check className="h-4 w-4 text-[#D7A65B]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="flex items-center gap-2 text-xs font-medium tracking-[0.1em] text-[#D7A65B] uppercase">
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    Phone
                  </dt>
                  <dd className="mt-2 flex items-center justify-between gap-3">
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      className="tabular-nums text-lg font-semibold text-[#F7EBDD] transition-colors hover:text-[#D7A65B]"
                    >
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(BRAND_CONFIG.phoneDisplay, 'phone')
                      }
                      aria-label="Copy phone number"
                      className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#F7EBDD]/15 text-[#CBB9A7] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
                    >
                      {copied === 'phone' ? (
                        <Check className="h-4 w-4 text-[#D7A65B]" aria-hidden="true" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-medium tracking-[0.1em] text-[#D7A65B] uppercase">
                    Price Range
                  </dt>
                  <dd className="tabular-nums mt-1.5 text-[14.5px] text-[#E8D4BC]">
                    {BRAND_CONFIG.priceRange}{' '}
                    <span className="text-[#CBB9A7]">
                      (as reported in the supplied listing)
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            {/* Functional Action Buttons */}
            <div className="mt-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onOpenOrder}
                className="min-h-[48px] cursor-pointer whitespace-nowrap rounded-sm bg-[#D7A65B] px-5 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#241711] uppercase transition-colors hover:bg-[#E8D4BC]"
              >
                Order Online
              </button>
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#F7EBDD]/28 px-5 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F7EBDD] uppercase transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={BRAND_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#F7EBDD]/20 px-5 py-3 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BRAND_CONFIG.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#F7EBDD]/20 px-5 py-3 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Right Embedded Google Maps Container */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[380px] w-full overflow-hidden rounded-[6px] border border-[#F7EBDD]/14 bg-[#241711]">
              <iframe
                title="DE' Indies Downtown, Deoria location map"
                src={BRAND_CONFIG.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[380px] w-full border-0 lg:min-h-[520px]"
              />
              <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center justify-between gap-3 rounded-sm bg-[#241711]/94 px-4 py-3 text-xs text-[#E8D4BC] shadow-lg backdrop-blur-sm">
                <span>
                  Inside {BRAND_CONFIG.associatedVenue}, Raghav Nagar, Deoria
                </span>
                <a
                  href={BRAND_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#D7A65B] hover:text-[#F7EBDD]"
                >
                  Open in Google Maps
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
