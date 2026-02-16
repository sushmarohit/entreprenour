import { describe, it, expect } from 'vitest';
import { isRazorpayConfigured } from './razorpay';

describe('razorpay', () => {
  it('isRazorpayConfigured returns a boolean', () => {
    expect(typeof isRazorpayConfigured()).toBe('boolean');
  });
});
