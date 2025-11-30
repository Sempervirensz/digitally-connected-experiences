# Commands to Run - Copy and Paste These

## Step 1: Install Supabase CLI (if not already installed)
```bash
npm install -g supabase
```

## Step 2: Login to Supabase
```bash
supabase login
```
(This will open your browser to authenticate)

## Step 3: Link Your Project
```bash
supabase link --project-ref nayshuhrgymzcbkbfevp
```

## Step 4: Set Supabase Secrets
Run these commands one by one:

```bash
supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE
```

```bash
supabase secrets set STRIPE_PRICE_SILVER=price_1SZGWRRfDv5GVEPRJzJCHbR0
```

```bash
supabase secrets set STRIPE_PRICE_GOLD=price_1SZGVpRfDv5GVEPR1oCfKsBV
```

```bash
supabase secrets set SITE_URL=http://localhost:5173
```

## Step 5: Deploy Edge Functions
```bash
supabase functions deploy create-checkout-session
```

```bash
supabase functions deploy stripe-webhook
```

## Step 6: After Deployment - Set Up Webhook in Stripe

1. Go to **Stripe Dashboard → Developers → Webhooks**
2. Click **"Add endpoint"**
3. **Endpoint URL:** `https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook`
4. **Description:** "Supabase Webhook Handler"
5. **Events to send:** Select these:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
6. Click **"Add endpoint"**
7. Click on the webhook you just created
8. In **"Signing secret"**, click **"Reveal"**
9. Copy the secret (starts with `whsec_`)
10. Run this command (replace with your actual webhook secret):
```bash
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE
```

## Step 7: Restart Your Dev Server
```bash
# Stop server (Ctrl+C or Cmd+C)
npm run dev
```

## ✅ Test It!
1. Go to http://localhost:5173/plans
2. Click **"Subscribe"** on Silver or Gold plan
3. Use test card: `4242 4242 4242 4242`
4. Any future expiry date, any CVC
5. Complete checkout!

