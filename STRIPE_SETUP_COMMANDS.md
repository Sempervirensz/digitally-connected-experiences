# Commands to Set Up Stripe - Run These After Getting Price IDs

## ✅ Step 1: Update .env.local File

Add these lines to your `.env.local` file (keep your existing Supabase keys):

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51SQ0j9RfDv5GVEPRdLrDP72sBVK5l6S8pjuU1OO9sFxaXRp6QcDhGFy84pxDD37Ajmjf36JIJk7GragUYiDhc0Sc00lCasqSAz
VITE_STRIPE_PRICE_SILVER=price_YOUR_SILVER_PRICE_ID_HERE
VITE_STRIPE_PRICE_GOLD=price_YOUR_GOLD_PRICE_ID_HERE
```

**Replace `price_YOUR_SILVER_PRICE_ID_HERE` and `price_YOUR_GOLD_PRICE_ID_HERE` with your actual Price IDs!**

## ✅ Step 2: Install Supabase CLI (if not installed)

```bash
npm install -g supabase
```

## ✅ Step 3: Login to Supabase

```bash
supabase login
```

## ✅ Step 4: Link Your Project

```bash
supabase link --project-ref nayshuhrgymzcbkbfevp
```

## ✅ Step 5: Set Supabase Secrets

Run these commands (replace `price_...` with your actual Price IDs):

```bash
# Stripe Secret Key
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE

# Stripe Price IDs (REPLACE WITH YOUR ACTUAL PRICE IDs)
supabase secrets set STRIPE_PRICE_SILVER=price_YOUR_SILVER_PRICE_ID_HERE
supabase secrets set STRIPE_PRICE_GOLD=price_YOUR_GOLD_PRICE_ID_HERE

# Site URL for redirects
supabase secrets set SITE_URL=http://localhost:5173
```

## ✅ Step 6: Deploy Edge Functions

```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
```

## ✅ Step 7: After Deployment - Get Webhook URL

Your webhook URL will be:
```
https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook
```

## ✅ Step 8: Create Webhook in Stripe

1. Go to **Stripe Dashboard → Developers → Webhooks**
2. Click **"Add endpoint"**
3. **Endpoint URL:** `https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook`
4. **Description:** "Supabase Webhook Handler"
5. **Events to send:** Select:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
6. Click **"Add endpoint"**
7. Click on the webhook you just created
8. In **"Signing secret"**, click **"Reveal"**
9. Copy the secret (starts with `whsec_`)

## ✅ Step 9: Add Webhook Secret to Supabase

```bash
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE
```

## ✅ Step 10: Restart Dev Server

```bash
# Stop server (Ctrl+C)
npm run dev
```

## 🎉 Done!

Test by going to http://localhost:5173/plans and clicking "Subscribe"!

