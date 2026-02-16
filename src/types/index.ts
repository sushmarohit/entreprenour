export type PackId = 'learners' | 'masters' | 'monthly';

export interface LearningPack {
  id: PackId;
  nameKey: string;
  badgeKey: string;
  originalPrice: number;
  offerPrice: number;
  descriptionKey: string;
  featuresKey: string;
  ctaKey: string;
  recommended?: boolean;
  featuresListKey: string;
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  handler: (response: RazorpayResponse) => void;
  prefill?: { email?: string; contact?: string };
  theme?: { color: string };
}

export interface RazorpayResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, handler: (response: RazorpayResponse) => void) => void;
    };
  }
}
