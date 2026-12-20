import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Loader2,
  MapPin,
  Minus,
  Phone,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../data/brandConfig';
import type { MenuItem } from '../data/menuData';
import { submitCustomerOrder } from '../services/orderService';
import type {
  FulfillmentType,
  OrderCartItem,
  SubmittedOrderReceipt,
} from '../types/order';

interface OrderModalProps {
  isOpen: boolean;
  menuItems: MenuItem[];
  selectedDish: string | null;
  onClose: () => void;
}

export function OrderModal({
  isOpen,
  menuItems,
  selectedDish,
  onClose,
}: OrderModalProps) {
  const availableItems = menuItems.filter((item) => item.available);

  const [cart, setCart] = useState<OrderCartItem[]>([]);
  const [dishToAdd, setDishToAdd] = useState<string>('');
  const [fulfillmentType, setFulfillmentType] =
    useState<FulfillmentType>('delivery');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedOrderReceipt | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Sync clicked dish into cart when opening the modal
  useEffect(() => {
    if (!isOpen) return;
    setErrorMessage(null);
    setReceipt(null);

    if (selectedDish) {
      const matched = availableItems.find(
        (item) => item.name.toLowerCase() === selectedDish.toLowerCase()
      );
      setCart((prev) => {
        const alreadyIn = prev.some(
          (entry) =>
            entry.dishName.toLowerCase() === selectedDish.toLowerCase()
        );
        if (alreadyIn) return prev;
        return [
          ...prev,
          {
            id: matched?.id ?? `dish-${Date.now()}`,
            dishName: matched?.name ?? selectedDish,
            category: matched?.category ?? 'Highlight',
            quantity: 1,
            unitPriceText: matched?.price ?? '',
          },
        ];
      });
    }

    if (!dishToAdd && availableItems[0]) {
      setDishToAdd(availableItems[0].id);
    }
  }, [isOpen, selectedDish]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddSelectedDish = () => {
    const target = availableItems.find((item) => item.id === dishToAdd);
    if (!target) return;
    setErrorMessage(null);
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === target.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === target.id
            ? { ...entry, quantity: Math.min(50, entry.quantity + 1) }
            : entry
        );
      }
      return [
        ...prev,
        {
          id: target.id,
          dishName: target.name,
          category: target.category,
          quantity: 1,
          unitPriceText: target.price,
        },
      ];
    });
  };

  const handleQuantityChange = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.id === id
            ? { ...entry, quantity: Math.min(50, entry.quantity + delta) }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSubmitting(true);

    try {
      const savedReceipt = await submitCustomerOrder({
        fullName,
        phone,
        email,
        fulfillmentType,
        deliveryAddress,
        specialInstructions,
        items: cart,
      });
      setReceipt(savedReceipt);
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to submit your order right now. Please call us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyReference = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.orderReference);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      // Clipboard may be blocked
    }
  };

  const handleStartAnotherOrder = () => {
    setReceipt(null);
    setCart([]);
    setSpecialInstructions('');
    setErrorMessage(null);
  };

  const totalItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#120A07]/88 p-3 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-[920px] flex-col overflow-hidden rounded-[6px] border border-[#F7EBDD]/15 bg-[#241711] text-[#F7EBDD] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 border-b border-[#F7EBDD]/12 px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <p className="text-[11px] font-medium tracking-[0.14em] text-[#D7A65B] uppercase">
              Place an Order
            </p>
            <h2
              id="order-modal-title"
              className="font-editorial mt-1 text-2xl font-bold text-[#F7EBDD]"
            >
              {receipt ? 'Order Saved' : BRAND_CONFIG.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ordering dialog"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm text-[#CBB9A7] transition-colors hover:bg-[#F7EBDD]/10 hover:text-[#F7EBDD]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          {receipt ? (
            <div className="mx-auto max-w-[540px] py-4 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#D7A65B]/15 text-[#D7A65B]">
                <Check className="h-7 w-7" aria-hidden="true" />
              </div>

              <h3 className="font-editorial mt-5 text-2xl font-bold text-[#F7EBDD]">
                Thank you, {fullName.trim() || 'Guest'}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#CBB9A7]">
                Your order request and contact details have been saved. Our
                kitchen will reach out on{' '}
                <span className="tabular-nums font-medium text-[#E8D4BC]">
                  {phone}
                </span>{' '}
                to confirm final pricing and preparation time.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3 border-y border-[#F7EBDD]/12 py-4">
                <div className="text-left">
                  <p className="text-[11px] tracking-[0.1em] text-[#CBB9A7] uppercase">
                    Order Reference
                  </p>
                  <p className="tabular-nums mt-0.5 text-lg font-semibold tracking-wide text-[#D7A65B]">
                    {receipt.orderReference}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyReference}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#F7EBDD]/20 px-3 py-1.5 text-xs font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
                >
                  {copiedRef ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D7A65B]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <ul className="mt-5 space-y-2 text-left text-sm text-[#E8D4BC]">
                {cart.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 border-b border-[#F7EBDD]/8 pb-2"
                  >
                    <span>
                      <span className="tabular-nums mr-2 font-semibold text-[#D7A65B]">
                        {item.quantity}×
                      </span>
                      {item.dishName}
                    </span>
                    <span className="tabular-nums text-xs text-[#CBB9A7]">
                      {item.unitPriceText || 'Price TBC'}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                  href={BRAND_CONFIG.phoneHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#D7A65B] px-6 py-2.5 text-[13px] font-semibold tracking-[0.04em] text-[#241711] uppercase transition-colors hover:bg-[#E8D4BC]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {BRAND_CONFIG.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={handleStartAnotherOrder}
                  className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-sm border border-[#F7EBDD]/20 px-5 py-2.5 text-[13px] font-medium text-[#E8D4BC] transition-colors hover:border-[#D7A65B] hover:text-[#D7A65B]"
                >
                  Place Another Order
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Left Column: Selected Dishes */}
              <div className="flex flex-col lg:col-span-5">
                <h3 className="text-xs font-semibold tracking-[0.12em] text-[#D7A65B] uppercase">
                  Your Dishes ({totalItemCount})
                </h3>

                {/* Quick Add Dish Control */}
                <div className="mt-3 flex gap-2">
                  <select
                    aria-label="Choose a dish to add"
                    value={dishToAdd}
                    onChange={(e) => setDishToAdd(e.target.value)}
                    className="min-w-0 flex-1 rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3 py-2.5 text-xs text-[#F7EBDD]"
                  >
                    {availableItems.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name} ({item.category})
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAddSelectedDish}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-sm border border-[#D7A65B]/70 px-3 py-2 text-xs font-semibold text-[#D7A65B] transition-colors hover:bg-[#D7A65B] hover:text-[#241711]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Add
                  </button>
                </div>

                {/* Selected Items List */}
                <div className="mt-4 flex-1 divide-y divide-[#F7EBDD]/10 border-y border-[#F7EBDD]/12">
                  {cart.length === 0 ? (
                    <p className="py-6 text-xs leading-relaxed text-[#CBB9A7]">
                      No dishes selected yet. Choose a highlight above and tap
                      Add to build your order.
                    </p>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-[#F7EBDD]">
                            {item.dishName}
                          </p>
                          <p className="mt-0.5 text-[11px] text-[#CBB9A7]">
                            {item.category} ·{' '}
                            {item.unitPriceText || 'Price confirmed by kitchen'}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.dishName}`}
                            onClick={() => handleQuantityChange(item.id, -1)}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#F7EBDD]/18 text-[#E8D4BC] hover:border-[#D7A65B]"
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums w-6 text-center text-xs font-semibold text-[#F7EBDD]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.dishName}`}
                            onClick={() => handleQuantityChange(item.id, 1)}
                            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[#F7EBDD]/18 text-[#E8D4BC] hover:border-[#D7A65B]"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${item.dishName}`}
                            onClick={() => handleRemoveItem(item.id)}
                            className="ml-1 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-[#CBB9A7] hover:text-red-300"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="mt-4 space-y-2 text-xs text-[#CBB9A7]">
                  <p>
                    Final bill is confirmed by the kitchen on call (reported
                    range: {BRAND_CONFIG.priceRange}).
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                    <a
                      href={BRAND_CONFIG.phoneHref}
                      className="inline-flex items-center gap-1 font-medium text-[#D7A65B] hover:text-[#F7EBDD]"
                    >
                      <Phone className="h-3 w-3" aria-hidden="true" />
                      {BRAND_CONFIG.phoneDisplay}
                    </a>
                    <a
                      href={BRAND_CONFIG.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#E8D4BC] hover:text-[#D7A65B]"
                    >
                      <MapPin className="h-3 w-3" aria-hidden="true" />
                      Get Directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Customer Details */}
              <div className="space-y-4 lg:col-span-7">
                <h3 className="text-xs font-semibold tracking-[0.12em] text-[#D7A65B] uppercase">
                  Customer Details
                </h3>

                {/* Fulfillment Segmented Control */}
                <div
                  role="radiogroup"
                  aria-label="Order fulfillment type"
                  className="grid grid-cols-2 gap-1 rounded-sm bg-[#1A100C] p-1"
                >
                  {(['delivery', 'pickup'] as const).map((type) => {
                    const active = fulfillmentType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setFulfillmentType(type)}
                        className={`min-h-[40px] cursor-pointer rounded-sm px-3 py-2 text-xs font-semibold tracking-[0.04em] uppercase transition-colors ${
                          active
                            ? 'bg-[#D7A65B] text-[#241711]'
                            : 'text-[#CBB9A7] hover:text-[#F7EBDD]'
                        }`}
                      >
                        {type === 'delivery'
                          ? 'Delivery'
                          : "Pickup · DE' Indies"}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="order-full-name"
                      className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                    >
                      Full Name <span className="text-[#D7A65B]">*</span>
                    </label>
                    <input
                      id="order-full-name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/45"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="order-phone"
                      className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                    >
                      Phone Number <span className="text-[#D7A65B]">*</span>
                    </label>
                    <input
                      id="order-phone"
                      type="tel"
                      required
                      maxLength={18}
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98108 58185"
                      className="tabular-nums w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/45"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-email"
                    className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                  >
                    Email{' '}
                    <span className="font-normal text-[#CBB9A7]">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="order-email"
                    type="email"
                    maxLength={160}
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/45"
                  />
                </div>

                {fulfillmentType === 'delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                    >
                      Delivery Address{' '}
                      <span className="text-[#D7A65B]">*</span>
                    </label>
                    <textarea
                      id="order-address"
                      rows={2}
                      required
                      maxLength={400}
                      autoComplete="street-address"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      placeholder="House / flat, landmark, locality in Deoria"
                      className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/45"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-notes"
                    className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                  >
                    Special Instructions{' '}
                    <span className="font-normal text-[#CBB9A7]">
                      (optional)
                    </span>
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    maxLength={600}
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Spice level, chutney preferences, or pickup time"
                    className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD] placeholder:text-[#CBB9A7]/45"
                  />
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="rounded-sm border border-[#B65F43]/70 bg-[#B65F43]/15 px-4 py-3 text-xs leading-relaxed text-[#F7EBDD]"
                  >
                    {errorMessage}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting || cart.length === 0}
                    className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D7A65B] px-6 py-3 text-sm font-semibold tracking-[0.05em] text-[#241711] uppercase transition-colors hover:bg-[#E8D4BC] disabled:cursor-not-allowed disabled:opacity-55"
                  >
                    {submitting ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        Saving Order...
                      </>
                    ) : (
                      `Submit Order (${totalItemCount} ${
                        totalItemCount === 1 ? 'item' : 'items'
                      })`
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
