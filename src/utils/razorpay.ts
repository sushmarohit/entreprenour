/**
 * Razorpay test integration.
 * Keys must be provided via VITE_RAZORPAY_KEY_ID (never hardcode).
 * Signature verification should be done on backend in production.
 */

const KEY_ID = import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined;

const SCRIPT_URL = 'https://checkout.razorpay.com/v1/checkout.js';

let scriptLoaded = false;
let loadPromise: Promise<void> | null = null;

export function getRazorpayKey(): string {
  if (!KEY_ID || KEY_ID.trim() === '') {
    throw new Error('Razorpay key not configured. Set VITE_RAZORPAY_KEY_ID in .env');
  }
  return KEY_ID;
}

export function isRazorpayConfigured(): boolean {
  return Boolean(KEY_ID && KEY_ID.trim() !== '');
}

export function loadRazorpayScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (scriptLoaded && window.Razorpay) return Promise.resolve();
  if (loadPromise) return loadPromise;

  loadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${SCRIPT_URL}"]`);
    if (existing) {
      scriptLoaded = true;
      resolve();
      return;
    }
    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      scriptLoaded = true;
      resolve();
    };
    script.onerror = () => reject(new Error('Failed to load Razorpay script'));
    document.body.appendChild(script);
  });

  return loadPromise;
}

/** Placeholder: In production, create order on your backend and verify signature server-side */
export function createOrderPlaceholder(_amount: number, _currency: string): Promise<{ orderId: string }> {
  return Promise.resolve({
    orderId: `order_test_${Date.now()}`,
  });
}
