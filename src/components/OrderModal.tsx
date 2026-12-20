import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';

interface OrderModalProps {
  isOpen: boolean;
  selectedDish: string | null;
  onClose: () => void;
}

export function OrderModal({ isOpen, selectedDish, onClose }: OrderModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasVerifiedOrderingUrl = Boolean(BRAND_CONFIG.orderingUrl.trim());

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.phoneDisplay);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120A07]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[520px] rounded-[6px] border border-[#F7EBDD]/15 bg-[#241711] p-6 text-[#F7EBDD] shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close ordering dialog"
          className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#CBB9A7] transition-colors hover:bg-[#F7EBDD]/10 hover:text-[#F7EBDD]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <p className="text-xs font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
          Order Your Favourites
        </p>
        <h2
          id="order-modal-title"
          className="font-editorial mt-2 text-2xl font-bold text-[#F7EBDD] sm:text-3xl"
        >
          {BRAND_CONFIG.name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#CBB9A7]">
          {hasVerifiedOrderingUrl
            ? 'Continue to our verified ordering platform to browse live availability and pricing.'
            : "Online checkout is not connected yet. Place your order directly by calling our cloud kitchen inside DE' Indies Downtown."}
        </p>

        {selectedDish && (
          <div className="mt-5 border-y border-[#F7EBDD]/12 py-3.5 text-sm">
            <span className="text-[#CBB9A7]">Selected highlight: </span>
            <strong className="font-semibold text-[#D7A65B]">
              {selectedDish}
            </strong>
          </div>
        )}

        <div className="mt-6 space-y-3">
          {hasVerifiedOrderingUrl ? (
            <a
              href={BRAND_CONFIG.orderingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#D7A65B] px-6 py-3 text-sm font-semibold tracking-[0.05em] text-[#241711] uppercase transition-colors hover:bg-[#E8D4BC]"
            >
              Order Online Now
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <a
              href={BRAND_CONFIG.phoneHref}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#D7A65B] px-6 py-3 text-sm font-semibold tracking-[0.05em] text-[#241711] uppercase transition-colors hover:bg-[#E8D4BC]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call to Order · {BRAND_CONFIG.phoneDisplay}
            </a>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleCopyPhone}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#F7EBDD]/20 px-4 py-2.5 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#D7A65B]" aria-hidden="true" />
                  Number Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Number
                </>
              )}
            </button>
            <a
              href={BRAND_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm border border-[#F7EBDD]/20 px-4 py-2.5 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
            >
              <MapPin className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          </div>
        </div>

        <p className="mt-6 text-xs leading-relaxed text-[#CBB9A7]/85">
          Location: {BRAND_CONFIG.addressFull}. Reported price range:{' '}
          {BRAND_CONFIG.priceRange}.
        </p>
      </div>
    </div>
  );
}
