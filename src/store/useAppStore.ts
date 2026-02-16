import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'dark' | 'light';
export type Language = 'en' | 'hi';

type PaymentModalState = {
  isOpen: boolean;
  packId: string | null;
  amount: number;
  currency: string;
};

type AppState = {
  theme: Theme;
  language: Language;
  paymentModal: PaymentModalState;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  setLanguage: (lang: Language) => void;
  openPaymentModal: (packId: string, amount: number, currency?: string) => void;
  closePaymentModal: () => void;
};

const initialPaymentModal: PaymentModalState = {
  isOpen: false,
  packId: null,
  amount: 0,
  currency: 'INR',
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'dark',
      language: 'en',
      paymentModal: initialPaymentModal,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
      setLanguage: (language) => set({ language }),
      openPaymentModal: (packId, amount, currency = 'INR') =>
        set({
          paymentModal: {
            isOpen: true,
            packId,
            amount,
            currency,
          },
        }),
      closePaymentModal: () => set({ paymentModal: initialPaymentModal }),
    }),
    {
      name: 'life-of-entrepreneur-storage',
      partialize: (s) => ({ theme: s.theme, language: s.language }),
    }
  )
);
