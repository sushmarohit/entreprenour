import { useCallback, useRef } from 'react';
import {
  loadRazorpayScript,
  getRazorpayKey,
  isRazorpayConfigured,
  createOrderPlaceholder,
} from '../utils/razorpay';
import type { RazorpayResponse } from '../types';

export type PaymentResult = { success: true; paymentId: string } | { success: false; error: string };

export function useRazorpayPayment() {
  const processingRef = useRef(false);

  const openCheckout = useCallback(
    async (
      amount: number,
      description: string,
      _packId: string,
      onSuccess: (res: RazorpayResponse) => void,
      onFailure: (err: string) => void
    ): Promise<void> => {
      if (processingRef.current) {
        onFailure('Please wait, a payment is already in progress.');
        return;
      }
      if (!isRazorpayConfigured()) {
        onFailure('Payment is not configured. Add VITE_RAZORPAY_KEY_ID to .env');
        return;
      }

      processingRef.current = true;
      try {
        await loadRazorpayScript();
        const key = getRazorpayKey();
        const { orderId } = await createOrderPlaceholder(amount, 'INR');

        const options = {
          key,
          amount: amount * 100,
          currency: 'INR',
          name: 'Life Of An Entrepreneur',
          description,
          order_id: orderId,
          handler(response: RazorpayResponse) {
            processingRef.current = false;
            onSuccess(response);
          },
          theme: { color: '#D4AF37' },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.on('payment.failed', () => {
          processingRef.current = false;
          onFailure('Payment failed.');
        });
        razorpay.open();
      } catch (e) {
        processingRef.current = false;
        const message = e instanceof Error ? e.message : 'Payment could not be started.';
        onFailure(message);
      }
    },
    []
  );

  return { openCheckout, isConfigured: isRazorpayConfigured() };
}
