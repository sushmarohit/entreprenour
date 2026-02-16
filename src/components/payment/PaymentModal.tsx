import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/useAppStore';
import { useRazorpayPayment } from '../../hooks/useRazorpayPayment';

const PACK_NAMES: Record<string, string> = {
  learners: "Learner's Pack",
  masters: "Master's Pack",
  monthly: 'Monthly Active Qualification',
};

export function PaymentModal() {
  const { t } = useTranslation();
  const { paymentModal, closePaymentModal } = useAppStore();
  const { openCheckout, isConfigured } = useRazorpayPayment();
  const { isOpen, packId, amount } = paymentModal;

  useEffect(() => {
    if (!isOpen) return;
    const onEscape = (e: KeyboardEvent) => e.key === 'Escape' && closePaymentModal();
    document.addEventListener('keydown', onEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onEscape);
      document.body.style.overflow = '';
    };
  }, [isOpen, closePaymentModal]);

  const handlePay = () => {
    if (!packId) return;
    const description = PACK_NAMES[packId] || packId;
    openCheckout(
      amount,
      description,
      packId,
      () => {
        closePaymentModal();
        // In production: send response to backend for signature verification, then show success
        alert(t('payment.success'));
      },
      (err) => {
        alert(`${t('payment.failed')} ${err}`);
      }
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="payment-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="w-full max-w-md rounded-2xl border border-gold/30 bg-surface p-6 shadow-gold-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="payment-modal-title" className="text-xl font-bold text-white">
              {packId && PACK_NAMES[packId]}
            </h2>
            <p className="mt-2 text-white/80">
              Amount: ₹{amount.toLocaleString('en-IN')} {packId === 'monthly' && '/ month'}
            </p>
            {!isConfigured && (
              <p className="mt-4 text-sm text-amber-400">
                Add VITE_RAZORPAY_KEY_ID to .env for test payments.
              </p>
            )}
            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={handlePay}
                disabled={!isConfigured}
                className="flex-1 rounded-xl bg-gold py-3 font-semibold text-black disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {isConfigured ? 'Proceed to Pay' : 'Not configured'}
              </button>
              <button
                type="button"
                onClick={closePaymentModal}
                className="rounded-xl border border-gold/50 px-4 py-3 font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {t('payment.close')}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
