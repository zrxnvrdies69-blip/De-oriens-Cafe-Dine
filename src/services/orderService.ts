import { getSupabaseClient } from '../lib/supabase';
import type {
  CustomerOrderInput,
  OrderStatus,
  SavedOrderRecord,
  SubmittedOrderReceipt,
} from '../types/order';

function formatSubmitError(message: string | undefined, code?: string): string {
  const lower = (message || '').toLowerCase();

  if (
    code === 'PGRST202' ||
    code === '42883' ||
    lower.includes('could not find the function') ||
    lower.includes('submit_deoriens_order')
  ) {
    return 'The order database tables are not set up yet. Please run supabase/schema.sql in your Supabase SQL Editor, or call us to order right now.';
  }

  if (
    code === '42501' ||
    lower.includes('row-level security') ||
    lower.includes('permission denied')
  ) {
    return 'Permission denied by database security rules. Confirm supabase/schema.sql was executed completely in your Supabase project.';
  }

  if (lower.includes('invalid api key') || lower.includes('unauthorized')) {
    return 'Database key was rejected. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY in your environment settings.';
  }

  if (lower.includes('failed to fetch') || lower.includes('networkerror')) {
    return 'Could not reach the database right now. Please check your connection or place your order by phone.';
  }

  return message || 'Unable to save your order right now. Please try again or call us directly.';
}

export async function submitCustomerOrder(
  input: CustomerOrderInput
): Promise<SubmittedOrderReceipt> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error(
      'Order storage is not configured yet. Please set VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY or call us directly.'
    );
  }

  const trimmedName = input.fullName.trim();
  const normalizedPhone = input.phone.replace(/[^0-9+]/g, '');
  const digitCount = normalizedPhone.replace(/[^0-9]/g, '').length;

  if (trimmedName.length < 2) {
    throw new Error('Please enter your full name.');
  }
  if (digitCount < 10 || digitCount > 15) {
    throw new Error('Please enter a valid 10 to 15 digit phone number.');
  }
  if (input.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    throw new Error('Please enter a valid email address or leave it blank.');
  }
  if (
    input.fulfillmentType === 'delivery' &&
    input.deliveryAddress.trim().length < 6
  ) {
    throw new Error('Please enter your complete delivery address.');
  }
  if (input.items.length === 0) {
    throw new Error('Please add at least one dish to your order.');
  }

  const { data, error } = await supabase.rpc('submit_deoriens_order', {
    p_full_name: trimmedName,
    p_phone: normalizedPhone,
    p_email: input.email.trim() || null,
    p_fulfillment_type: input.fulfillmentType,
    p_delivery_address:
      input.fulfillmentType === 'delivery'
        ? input.deliveryAddress.trim()
        : null,
    p_special_instructions: input.specialInstructions.trim() || null,
    p_items: input.items.map((item) => ({
      dish_name: item.dishName,
      category: item.category,
      quantity: item.quantity,
      unit_price_text: item.unitPriceText || null,
    })),
  });

  if (error) {
    throw new Error(formatSubmitError(error.message, error.code));
  }

  const receipt = data as {
    order_reference?: string;
    status?: OrderStatus;
    created_at?: string;
  } | null;

  if (!receipt?.order_reference) {
    throw new Error('Order could not be confirmed. Please call the kitchen to verify.');
  }

  return {
    orderReference: receipt.order_reference,
    status: receipt.status ?? 'pending',
    createdAt: receipt.created_at ?? new Date().toISOString(),
  };
}

export async function fetchOwnerOrders(): Promise<SavedOrderRecord[]> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { data, error } = await supabase
    .from('orders')
    .select(
      `
      id,
      order_reference,
      fulfillment_type,
      delivery_address,
      special_instructions,
      status,
      created_at,
      customers ( full_name, phone, email ),
      order_items ( id, dish_name, category, quantity, unit_price_text )
    `
    )
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    throw new Error(formatSubmitError(error.message, error.code));
  }

  const rows = (data ?? []) as Array<
    Omit<SavedOrderRecord, 'customers'> & {
      customers: SavedOrderRecord['customers'] | SavedOrderRecord['customers'][];
    }
  >;

  return rows.map((row) => ({
    ...row,
    customers: Array.isArray(row.customers)
      ? row.customers[0] ?? null
      : row.customers ?? null,
  }));
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const { error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId);

  if (error) {
    throw new Error(formatSubmitError(error.message, error.code));
  }
}
