# Complete Stripe Setup Guide - Step by Step

## ✅ Step 1: Get Your Stripe Keys

Go to https://dashboard.stripe.com/test/apikeys and copy:
1. **Publishable Key** (starts with `pk_test_`)
2. **Secret Key** (starts with `sk_test_`)

## ✅ Step 2: Get Your Price IDs

1. Go to Stripe Dashboard → Products
2. Click on your **Silver** product
3. Copy the **Price ID** (starts with `price_`)
4. Click on your **Gold** product
5. Copy the **Price ID** (starts with `price_`)

## ✅ Step 3: Create the Subscriptions Table

Go to **Supabase Dashboard → SQL Editor** and run this:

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

Click **Run** to execute.

## ✅ Step 4: Add Keys to .env.local

Add these lines to your `.env.local` file:

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_key_here
VITE_STRIPE_PRICE_SILVER=price_your_silver_price_id_here
VITE_STRIPE_PRICE_GOLD=price_your_gold_price_id_here
```

**Replace the values with your actual keys!**

## ✅ Step 5: Install Supabase CLI

```bash
npm install -g supabase
```

## ✅ Step 6: Login to Supabase

```bash
supabase login
```

This will open your browser to authenticate.

## ✅ Step 7: Link Your Project

```bash
supabase link --project-ref nayshuhrgymzcbkbfevp
```

## ✅ Step 8: Set Supabase Secrets

Run these commands (replace with your actual values):

```bash
# Stripe Secret Key
supabase secrets set STRIPE_SECRET_KEY=sk_test_your_secret_key_here

# Stripe Price IDs
supabase secrets set STRIPE_PRICE_SILVER=price_your_silver_price_id_here
supabase secrets set STRIPE_PRICE_GOLD=price_your_gold_price_id_here

# Site URL (for redirects after payment)
supabase secrets set SITE_URL=http://localhost:5173
```

## ✅ Step 9: Deploy Edge Functions

```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

## ✅ Step 10: Set Up Stripe Webhook

### 10a. Get Your Function URL

After deploying, your webhook URL will be:
```
https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook
```

### 10b. Create Webhook in Stripe

1. Go to **Stripe Dashboard → Developers → Webhooks**
2. Click **"Add endpoint"**
3. **Endpoint URL:** Paste the URL above
4. **Description:** "Supabase Webhook Handler"
5. **Events to send:** Select these events:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
6. Click **"Add endpoint"**

### 10c. Copy Webhook Signing Secret

1. After creating the webhook, click on it
2. In the **"Signing secret"** section, click **"Reveal"**
3. Copy the secret (starts with `whsec_`)

### 10d. Add Webhook Secret to Supabase

```bash
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

## ✅ Step 11: Restart Your Dev Server

```bash
# Stop server (Ctrl+C)
npm run dev
```

## ✅ Step 12: Test It!

1. Go to http://localhost:5173/plans
2. Click **"Subscribe"** on Silver or Gold plan
3. Use test card: `4242 4242 4242 4242`
4. Any future expiry date, any CVC
5. Complete checkout
6. You should be redirected back!

## 🎉 Done!

Your Stripe integration is now complete!

---

## 🔍 Verify Everything Works

1. **Check Supabase Table:**
   - Go to Supabase Dashboard → Table Editor → `subscriptions`
   - You should see a new row after successful payment

2. **Check Stripe Dashboard:**
   - Go to Stripe Dashboard → Customers
   - You should see the customer created

3. **Check Webhook Logs:**
   - Go to Stripe Dashboard → Developers → Webhooks
   - Click on your webhook
   - Check "Recent events" to see if webhooks are being received

---

## 🆘 Troubleshooting

**"Failed to create checkout session"**
- Check your Stripe keys in `.env.local`
- Make sure Edge Functions are deployed
- Check browser console for errors

**Webhook not receiving events**
- Verify webhook URL is correct
- Check webhook secret is set in Supabase
- Look at Stripe webhook logs for errors

**Subscription not updating in database**
- Check Supabase Edge Function logs
- Verify webhook events are being received
- Check `subscriptions` table for new rows

