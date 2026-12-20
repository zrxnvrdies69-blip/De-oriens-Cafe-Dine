import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';

interface HeaderProps {
  activeSection: string;
  heroTone: 'light' | 'dark';
  onOpenOrder: () => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'menu', label: 'Our Menu', href: '#menu' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export function Header({ activeSection, heroTone, onOpenOrder }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const useDarkInk = !scrolled && heroTone === 'dark';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'border-b border-[#F7EBDD]/12 bg-[#241711]/92 backdrop-blur-md'
            : useDarkInk
              ? 'border-b border-transparent bg-transparent'
              : 'border-b border-transparent bg-gradient-to-b from-[#241711]/55 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-8 px-5 sm:px-8 lg:h-[76px] lg:px-12">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="#home"
            className={`font-wordmark shrink-0 whitespace-nowrap text-2xl font-extrabold tracking-[0.04em] transition-colors duration-300 lg:text-[26px] ${
              useDarkInk
                ? 'text-[#241711] hover:text-[#6B4226]'
                : 'text-[#F7EBDD] hover:text-[#D7A65B]'
            }`}
          >
            {BRAND_CONFIG.wordmark}
          </a>

          {/* Zone 2: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`group relative shrink-0 whitespace-nowrap py-1 text-[13.5px] font-medium tracking-[0.02em] transition-colors duration-200 ${
                    useDarkInk
                      ? isActive
                        ? 'text-[#241711]'
                        : 'text-[#35231B]/80 hover:text-[#241711]'
                      : isActive
                        ? 'text-[#F7EBDD]'
                        : 'text-[#F7EBDD]/82 hover:text-[#F7EBDD]'
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] origin-left transition-transform duration-300 ${
                      useDarkInk ? 'bg-[#8F432D]' : 'bg-[#D7A65B]'
                    } ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Desktop Actions & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={BRAND_CONFIG.phoneHref}
              className={`hidden shrink-0 items-center gap-1.5 whitespace-nowrap text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 md:inline-flex ${
                useDarkInk
                  ? 'text-[#241711] hover:text-[#8F432D]'
                  : 'text-[#F7EBDD]/90 hover:text-[#D7A65B]'
              }`}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Call Us
            </a>

            <button
              type="button"
              onClick={onOpenOrder}
              className={`hidden shrink-0 cursor-pointer whitespace-nowrap rounded-sm px-5 py-2.5 text-[13px] font-semibold tracking-[0.04em] transition-colors duration-200 sm:inline-flex sm:items-center sm:justify-center ${
                useDarkInk
                  ? 'bg-[#241711] text-[#F7EBDD] hover:bg-[#35231B]'
                  : 'bg-[#D7A65B] text-[#241711] hover:bg-[#E8D4BC]'
              }`}
            >
              Order Now
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className={`inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors lg:hidden ${
                useDarkInk
                  ? 'text-[#241711] hover:bg-[#241711]/10'
                  : 'text-[#F7EBDD] hover:bg-[#F7EBDD]/10'
              }`}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Navigation */}
      <div
        className={`fixed inset-0 z-50 transition-[opacity,visibility] duration-300 lg:hidden ${
          mobileOpen ? 'visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#140C09]/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-full max-w-[360px] flex-col justify-between bg-[#241711] p-7 text-[#F7EBDD] shadow-2xl transition-transform duration-300 ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#F7EBDD]/12 pb-5">
              <span className="font-wordmark text-2xl font-extrabold tracking-[0.04em] text-[#F7EBDD]">
                {BRAND_CONFIG.wordmark}
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-[#F7EBDD] hover:bg-[#F7EBDD]/10"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-8 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[48px] items-center border-b border-[#F7EBDD]/8 text-lg font-medium tracking-[0.01em] transition-colors ${
                    activeSection === link.id
                      ? 'text-[#D7A65B]'
                      : 'text-[#F7EBDD] hover:text-[#D7A65B]'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenOrder();
              }}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-sm bg-[#D7A65B] px-6 py-3 text-sm font-semibold tracking-[0.05em] text-[#241711] uppercase transition-colors hover:bg-[#E8D4BC]"
            >
              Order Now
            </button>
            <a
              href={BRAND_CONFIG.phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm border border-[#F7EBDD]/25 px-6 py-3 text-sm font-medium text-[#F7EBDD] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {BRAND_CONFIG.phoneDisplay}
            </a>
            <p className="pt-2 text-center text-xs text-[#CBB9A7]">
              {BRAND_CONFIG.currentIdentity}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
