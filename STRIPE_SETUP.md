# Stripe Integration Setup Guide

## Overview
This guide will help you integrate Stripe for subscription payments using Supabase Edge Functions as the backend.

## Prerequisites
1. Stripe account (sign up at https://stripe.com)
2. Supabase project (already set up)
3. Supabase CLI installed

## Step 1: Install Dependencies

```bash
npm install @stripe/stripe-js stripe
```

## Step 2: Get Your Stripe Keys

1. Go to https://dashboard.stripe.com/test/apikeys
2. Copy your **Publishable Key** (starts with `pk_test_`)
3. Copy your **Secret Key** (starts with `sk_test_`)

## Step 3: Add Stripe Keys to Environment Variables

Add to your `.env.local` file:
```
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...  # This goes in Supabase, not .env.local
```

## Step 4: Install Supabase CLI (if not already installed)

```bash
npm install -g supabase
```

## Step 5: Initialize Supabase Functions (if not done)

```bash
supabase init
supabase functions new create-checkout-session
supabase functions new stripe-webhook
```

## Step 6: Create Stripe Products & Prices

In your Stripe Dashboard:
1. Go to Products → Add Product
2. Create products for "Silver" ($29/month) and "Gold" ($99/month)
3. Set them as recurring subscriptions
4. Copy the Price IDs (they start with `price_`)

## Step 7: Update Supabase Database Schema

You'll need to add a `subscriptions` table to track user subscriptions:

```sql
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  stripe_customer_id text,
  stripe_subscription_id text,
  status text, -- active, canceled, past_due, etc.
  plan_tier text, -- free, silver, gold
  current_period_end timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer_id ON public.subscriptions(stripe_customer_id);
```

## Step 8: Deploy Edge Functions

```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

## Step 9: Configure Stripe Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Add endpoint: `https://[your-project-ref].supabase.co/functions/v1/stripe-webhook`
3. Select events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
4. Copy the webhook signing secret (starts with `whsec_`)

## Step 10: Add Webhook Secret to Supabase

In Supabase Dashboard → Project Settings → Edge Functions → Secrets:
- Add `STRIPE_SECRET_KEY`
- Add `STRIPE_WEBHOOK_SECRET`

## Testing

1. Use Stripe test cards: https://stripe.com/docs/testing
2. Test card: `4242 4242 4242 4242`
3. Any future expiry date and CVC

## Next Steps

After setup, the integration will:
- Create Stripe Checkout sessions when users select paid plans
- Handle webhooks to update subscription status in Supabase
- Sync subscription status with user accounts

