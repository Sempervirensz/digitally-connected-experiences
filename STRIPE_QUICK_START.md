# Stripe Integration - Quick Start Guide

## ✅ What's Already Done

1. ✅ Stripe packages installed (`@stripe/stripe-js`, `stripe`)
2. ✅ Frontend Stripe integration code created
3. ✅ PlanSelection page updated to use Stripe
4. ✅ Supabase Edge Functions created (ready to deploy)
5. ✅ Database migration SQL created

## 🚀 Next Steps (Do These in Order)

### Step 1: Get Your Stripe Keys

1. Go to https://dashboard.stripe.com/test/apikeys
2. Copy your **Publishable Key** (starts with `pk_test_`)
3. Copy your **Secret Key** (starts with `sk_test_`)

### Step 2: Create Stripe Products & Prices

1. Go to Stripe Dashboard → Products → Add Product
2. Create product: **"Silver Plan"**
   - Price: $29/month
   - Billing period: Monthly
   - Copy the **Price ID** (starts with `price_`)
3. Create product: **"Gold Plan"**
   - Price: $99/month
   - Billing period: Monthly
   - Copy the **Price ID** (starts with `price_`)

### Step 3: Add Stripe Keys to .env.local

Add these lines to your `.env.local` file:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
VITE_STRIPE_PRICE_SILVER=price_your_silver_price_id_here
VITE_STRIPE_PRICE_GOLD=price_your_gold_price_id_here
```

### Step 4: Create Subscriptions Table in Supabase

1. Go to Supabase Dashboard → SQL Editor
2. Run this SQL:

```sql
CREATE TABLE IF NOT EXISTS public.subscriptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text NOT NULL,
  stripe_customer_id text UNIQUE,
  stripe_subscription_id text UNIQUE,
  status text NOT NULL,
  plan_tier text NOT NULL CHECK (plan_tier IN ('free', 'silver', 'gold')),
  current_period_end timestamp with time zone,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_subscriptions_user_id ON public.subscriptions(user_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_customer_id ON public.subscriptions(stripe_customer_id);
CREATE INDEX IF NOT EXISTS idx_subscriptions_stripe_subscription_id ON public.subscriptions(stripe_subscription_id);
```

### Step 5: Install Supabase CLI (if not installed)

```bash
npm install -g supabase
```

### Step 6: Login to Supabase CLI

```bash
supabase login
```

### Step 7: Link Your Project

```bash
supabase link --project-ref nayshuhrgymzcbkbfevp
```

### Step 8: Set Supabase Secrets

```bash
# Set Stripe Secret Key
supabase secrets set STRIPE_SECRET_KEY=sk_test_your_secret_key_here

# Set Stripe Price IDs
supabase secrets set STRIPE_PRICE_SILVER=price_your_silver_price_id_here
supabase secrets set STRIPE_PRICE_GOLD=price_your_gold_price_id_here

# Set Webhook Secret (you'll get this after setting up the webhook)
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here

# Set your site URL (for redirects)
supabase secrets set SITE_URL=http://localhost:5173
```

### Step 9: Deploy Edge Functions

```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

### Step 10: Set Up Stripe Webhook

1. Go to Stripe Dashboard → Developers → Webhooks
2. Click "Add endpoint"
3. Endpoint URL: `https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook`
4. Select events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
5. Click "Add endpoint"
6. Copy the **Signing secret** (starts with `whsec_`)
7. Update the secret in Supabase:
   ```bash
   supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
   ```

### Step 11: Restart Your Dev Server

```bash
# Stop server (Ctrl+C)
npm run dev
```

### Step 12: Test It!

1. Go to http://localhost:5173/plans
2. Click "Subscribe" on Silver or Gold plan
3. Use Stripe test card: `4242 4242 4242 4242`
4. Any future expiry date, any CVC
5. Complete checkout
6. You should be redirected back to your app

## 🎯 What Happens Now?

- When user clicks "Subscribe" → Redirects to Stripe Checkout
- After payment → Webhook updates subscription in database
- User plan is automatically upgraded
- Subscription status synced with Stripe

## 📝 Notes

- **Test Mode**: You're using Stripe test mode (keys start with `pk_test_` and `sk_test_`)
- **Production**: When ready, switch to live keys and update webhook URL
- **Local Testing**: Webhook won't work locally - use Stripe CLI for local webhook testing

## 🔧 Troubleshooting

**"Failed to create checkout session"**
- Check your Stripe keys in `.env.local`
- Make sure Supabase Edge Functions are deployed
- Check browser console for errors

**Webhook not working**
- Verify webhook URL in Stripe Dashboard
- Check Supabase Edge Function logs
- Make sure `STRIPE_WEBHOOK_SECRET` is set correctly

**Subscription not updating**
- Check Supabase `subscriptions` table
- Verify webhook events are being received
- Check Edge Function logs in Supabase Dashboard

