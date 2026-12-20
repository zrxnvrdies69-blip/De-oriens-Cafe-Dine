import { Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';

export function Footer() {
  return (
    <footer className="border-t border-[#F7EBDD]/12 bg-[#1A100C] text-[#E8D4BC]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="font-wordmark inline-block text-3xl font-extrabold tracking-[0.04em] text-[#F7EBDD]"
            >
              {BRAND_CONFIG.wordmark}
            </a>
            <p className="font-editorial mt-3 max-w-[34ch] text-lg font-semibold text-[#D7A65B]">
              {BRAND_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-[44ch] text-[13.5px] leading-relaxed text-[#CBB9A7]">
              Now operating as a cloud kitchen inside{' '}
              {BRAND_CONFIG.associatedVenue}, Deoria.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#D7A65B] uppercase">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Our Menu', href: '#menu' },
                { label: 'About Us', href: '#about' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[#CBB9A7] transition-colors hover:text-[#F7EBDD]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-[#D7A65B] uppercase">
              Contact
            </h3>
            <div className="mt-5 space-y-3 text-sm text-[#CBB9A7]">
              <p>
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="tabular-nums inline-flex items-center gap-2 font-medium text-[#F7EBDD] transition-colors hover:text-[#D7A65B]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D7A65B]" aria-hidden="true" />
                  {BRAND_CONFIG.phoneDisplay}
                </a>
              </p>
              <p className="leading-relaxed">{BRAND_CONFIG.addressShort}.</p>
              <p className="text-xs text-[#CBB9A7]/80">
                Google Rating: {BRAND_CONFIG.googleRating.score}/
                {BRAND_CONFIG.googleRating.outOf} (
                {BRAND_CONFIG.googleRating.reviewCount} reviews, supplied)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#F7EBDD]/10 pt-8 text-xs text-[#CBB9A7]/80 sm:flex-row sm:items-center">
          <p>{BRAND_CONFIG.copyright}</p>
          <p>{BRAND_CONFIG.currentIdentity}</p>
        </div>
      </div>
    </footer>
  );
}
