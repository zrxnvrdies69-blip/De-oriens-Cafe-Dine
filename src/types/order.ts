export type FulfillmentType = 'delivery' | 'pickup';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'ready'
  | 'completed'
  | 'cancelled';

export interface OrderCartItem {
  id: string;
  dishName: string;
  category: string;
  quantity: number;
  unitPriceText: string;
}

export interface CustomerOrderInput {
  fullName: string;
  phone: string;
  email: string;
  fulfillmentType: FulfillmentType;
  deliveryAddress: string;
  specialInstructions: string;
  items: OrderCartItem[];
}

export interface SubmittedOrderReceipt {
  orderReference: string;
  status: OrderStatus;
  createdAt: string;
}

export interface SavedOrderRecord {
  id: string;
  order_reference: string;
  fulfillment_type: FulfillmentType;
  delivery_address: string | null;
  special_instructions: string | null;
  status: OrderStatus;
  created_at: string;
  customers: {
    full_name: string;
    phone: string;
    email: string | null;
  } | null;
  order_items: Array<{
    id: string;
    dish_name: string;
    category: string | null;
    quantity: number;
    unit_price_text: string | null;
  }>;
}
