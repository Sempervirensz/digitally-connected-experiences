import { loadStripe, Stripe } from '@stripe/stripe-js';

// Initialize Stripe
let stripePromise: Promise<Stripe | null>;

export const getStripe = () => {
  if (!stripePromise) {
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
    if (!publishableKey) {
      console.warn('Stripe publishable key not found');
      return Promise.resolve(null);
    }
    stripePromise = loadStripe(publishableKey);
  }
  return stripePromise;
};

// Plan to Stripe Price ID mapping
// You'll need to replace these with your actual Stripe Price IDs
export const PLAN_PRICE_IDS: Record<string, string> = {
  silver: import.meta.env.VITE_STRIPE_PRICE_SILVER || 'price_silver_monthly',
  gold: import.meta.env.VITE_STRIPE_PRICE_GOLD || 'price_gold_monthly',
};

// Create checkout session
export async function createCheckoutSession(planTier: string, userId: string, userEmail: string) {
  try {
    // Call Supabase Edge Function to create checkout session
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-checkout-session`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({
          planTier,
          userId,
          userEmail,
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create checkout session');
    }

    const { url } = await response.json();

    if (!url) {
      throw new Error('Failed to create checkout session');
    }

    // Redirect to Stripe Checkout
    window.location.href = url;
  } catch (error: any) {
    console.error('Error creating checkout session:', error);
    throw error;
  }
}

// Create customer portal session (for managing subscriptions)
export async function createPortalSession(customerId: string) {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/create-portal-session`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        },
        body: JSON.stringify({ customerId }),
      }
    );

    const { url } = await response.json();
    
    if (!url) {
      throw new Error('Failed to create portal session');
    }

    window.location.href = url;
  } catch (error) {
    console.error('Error creating portal session:', error);
    throw error;
  }
}

