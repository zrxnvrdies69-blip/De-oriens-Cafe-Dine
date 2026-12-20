import { useCallback, useEffect, useState } from 'react';
import { Loader2, LogOut, Phone, RefreshCw, X } from 'lucide-react';
import { getSupabaseClient } from '../lib/supabase';
import { fetchOwnerOrders, updateOrderStatus } from '../services/orderService';
import type { OrderStatus, SavedOrderRecord } from '../types/order';

interface OrdersAdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const STATUS_OPTIONS: OrderStatus[] = [
  'pending',
  'confirmed',
  'preparing',
  'ready',
  'completed',
  'cancelled',
];

export function OrdersAdminDrawer({ isOpen, onClose }: OrdersAdminDrawerProps) {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  const [orders, setOrders] = useState<SavedOrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    setErrorMessage(null);
    try {
      const records = await fetchOwnerOrders();
      setOrders(records);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not load orders.'
      );
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const supabase = getSupabaseClient();
    if (!supabase) {
      setAuthLoading(false);
      setErrorMessage(
        'Database connection variables are not configured yet.'
      );
      return;
    }

    let mounted = true;
    setAuthLoading(true);
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      const sessionEmail = data.session?.user?.email ?? null;
      setUserEmail(sessionEmail);
      setAuthLoading(false);
      if (sessionEmail) {
        loadOrders();
      }
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const nextEmail = session?.user?.email ?? null;
        setUserEmail(nextEmail);
        if (!nextEmail) setOrders([]);
      }
    );

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, [isOpen, loadOrders]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setSigningIn(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: emailInput.trim(),
        password: passwordInput,
      });
      if (error) throw error;
      setPasswordInput('');
      await loadOrders();
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Sign-in failed. Check credentials.'
      );
    } finally {
      setSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    await supabase.auth.signOut();
    setUserEmail(null);
    setOrders([]);
  };

  const handleStatusChange = async (orderId: string, nextStatus: OrderStatus) => {
    setUpdatingId(orderId);
    setErrorMessage(null);
    try {
      await updateOrderStatus(orderId, nextStatus);
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: nextStatus } : order
        )
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Could not update status.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kitchen orders dashboard"
      className="fixed inset-0 z-50 flex justify-end bg-[#120A07]/82 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[600px] flex-col bg-[#241711] text-[#F7EBDD] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F7EBDD]/12 px-6 py-5">
          <div>
            <h2 className="font-editorial text-xl font-bold text-[#F7EBDD]">
              Kitchen Orders
            </h2>
            <p className="mt-0.5 text-xs text-[#CBB9A7]">
              Owner access only · Customer records are protected.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close kitchen orders"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#CBB9A7] hover:bg-[#F7EBDD]/10 hover:text-[#F7EBDD]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {authLoading ? (
            <div className="flex items-center justify-center py-16 text-sm text-[#CBB9A7]">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Checking session...
            </div>
          ) : !userEmail ? (
            <div className="mx-auto max-w-[400px] py-6">
              <p className="text-sm leading-relaxed text-[#CBB9A7]">
                Sign in with your authorized kitchen owner account to view saved
                orders and update preparation status. You can also view all
                records directly inside your database Table Editor.
              </p>

              <form onSubmit={handleSignIn} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="owner-email"
                    className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                  >
                    Owner Email
                  </label>
                  <input
                    id="owner-email"
                    type="email"
                    required
                    autoComplete="username"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="owner-password"
                    className="mb-1.5 block text-xs font-medium text-[#E8D4BC]"
                  >
                    Password
                  </label>
                  <input
                    id="owner-password"
                    type="password"
                    required
                    autoComplete="current-password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full rounded-sm border border-[#F7EBDD]/20 bg-[#1A100C] px-3.5 py-2.5 text-sm text-[#F7EBDD]"
                  />
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="rounded-sm border border-[#B65F43]/70 bg-[#B65F43]/15 px-3.5 py-2.5 text-xs text-[#F7EBDD]"
                  >
                    {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={signingIn}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#D7A65B] px-5 py-2.5 text-sm font-semibold text-[#241711] hover:bg-[#E8D4BC] disabled:opacity-60"
                >
                  {signingIn ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F7EBDD]/10 pb-4">
                <p className="truncate text-xs text-[#CBB9A7]">
                  Signed in as{' '}
                  <span className="font-medium text-[#E8D4BC]">{userEmail}</span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={loadOrders}
                    disabled={loadingOrders}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#F7EBDD]/18 px-3 py-1.5 text-xs font-medium text-[#E8D4BC] hover:border-[#D7A65B]"
                  >
                    <RefreshCw
                      className={`h-3.5 w-3.5 ${
                        loadingOrders ? 'animate-spin' : ''
                      }`}
                      aria-hidden="true"
                    />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-sm border border-[#F7EBDD]/18 px-3 py-1.5 text-xs font-medium text-[#CBB9A7] hover:border-[#B65F43] hover:text-[#F7EBDD]"
                  >
                    <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                    Sign Out
                  </button>
                </div>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-4 rounded-sm border border-[#B65F43]/70 bg-[#B65F43]/15 px-3.5 py-2.5 text-xs text-[#F7EBDD]"
                >
                  {errorMessage}
                </p>
              )}

              {loadingOrders && orders.length === 0 ? (
                <div className="flex items-center justify-center py-14 text-sm text-[#CBB9A7]">
                  <Loader2
                    className="mr-2 h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  Loading orders...
                </div>
              ) : orders.length === 0 ? (
                <p className="py-12 text-center text-sm text-[#CBB9A7]">
                  No orders found yet. Make sure your account is added to
                  owner_accounts in your database schema.
                </p>
              ) : (
                <ul className="mt-4 space-y-4">
                  {orders.map((order) => (
                    <li
                      key={order.id}
                      className="rounded-sm border border-[#F7EBDD]/12 bg-[#1A100C] p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <p className="tabular-nums text-sm font-semibold text-[#D7A65B]">
                            {order.order_reference}
                          </p>
                          <p className="tabular-nums mt-0.5 text-[11px] text-[#CBB9A7]">
                            {new Date(order.created_at).toLocaleString('en-IN')} ·{' '}
                            {order.fulfillment_type === 'delivery'
                              ? 'Delivery'
                              : 'Pickup'}
                          </p>
                        </div>

                        <select
                          aria-label={`Order status for ${order.order_reference}`}
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) =>
                            handleStatusChange(
                              order.id,
                              e.target.value as OrderStatus
                            )
                          }
                          className="rounded-sm border border-[#F7EBDD]/20 bg-[#241711] px-2.5 py-1.5 text-xs font-medium capitalize text-[#F7EBDD]"
                        >
                          {STATUS_OPTIONS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </div>

                      {order.customers && (
                        <div className="mt-3 border-t border-[#F7EBDD]/10 pt-3 text-xs text-[#E8D4BC]">
                          <p className="font-semibold text-[#F7EBDD]">
                            {order.customers.full_name}
                          </p>
                          <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[#CBB9A7]">
                            <a
                              href={`tel:${order.customers.phone}`}
                              className="tabular-nums inline-flex items-center gap-1 text-[#D7A65B] hover:underline"
                            >
                              <Phone className="h-3 w-3" aria-hidden="true" />
                              {order.customers.phone}
                            </a>
                            {order.customers.email && (
                              <span>{order.customers.email}</span>
                            )}
                          </p>
                          {order.delivery_address && (
                            <p className="mt-1.5 text-[#CBB9A7]">
                              {order.delivery_address}
                            </p>
                          )}
                        </div>
                      )}

                      <ul className="mt-3 space-y-1 border-t border-[#F7EBDD]/10 pt-3 text-xs text-[#E8D4BC]">
                        {order.order_items.map((item) => (
                          <li
                            key={item.id}
                            className="flex items-center justify-between gap-2"
                          >
                            <span>
                              <span className="tabular-nums mr-1.5 font-semibold text-[#D7A65B]">
                                {item.quantity}×
                              </span>
                              {item.dish_name}
                            </span>
                            {item.unit_price_text && (
                              <span className="tabular-nums text-[#CBB9A7]">
                                {item.unit_price_text}
                              </span>
                            )}
                          </li>
                        ))}
                      </ul>

                      {order.special_instructions && (
                        <p className="mt-2.5 border-t border-[#F7EBDD]/8 pt-2 text-[11.5px] italic text-[#CBB9A7]">
                          Note: {order.special_instructions}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
