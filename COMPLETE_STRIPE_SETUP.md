# ✅ Complete Stripe Setup - Follow These Steps

## 🎯 What We Have
- ✅ Stripe Publishable Key
- ✅ Stripe Secret Key  
- ✅ Silver Price ID: `price_1SZGWRRfDv5GVEPRJzJCHbR0`
- ✅ Gold Price ID: `price_1SZGVpRfDv5GVEPR1oCfKsBV`
- ✅ Subscriptions table created in Supabase

## 📝 Step 1: Update .env.local File

Open your `.env.local` file and add these lines (keep your existing Supabase keys):

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51SQ0j9RfDv5GVEPRdLrDP72sBVK5l6S8pjuU1OO9sFxaXRp6QcDhGFy84pxDD37Ajmjf36JIJk7GragUYiDhc0Sc00lCasqSAz
VITE_STRIPE_PRICE_SILVER=price_1SZGWRRfDv5GVEPRJzJCHbR0
VITE_STRIPE_PRICE_GOLD=price_1SZGVpRfDv5GVEPR1oCfKsBV
```

Your complete `.env.local` should have:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_STRIPE_PUBLISHABLE_KEY` (new)
- `VITE_STRIPE_PRICE_SILVER` (new)
- `VITE_STRIPE_PRICE_GOLD` (new)

**Save the file!**

## 📝 Step 2: Install Supabase CLI

Run this command:

```bash
npm install -g supabase
```

Wait for it to finish installing.

## 📝 Step 3: Login to Supabase

```bash
supabase login
```

This will open your browser. Log in and authorize the CLI.

## 📝 Step 4: Link Your Project

```bash
supabase link --project-ref nayshuhrgymzcbkbfevp
```

It will ask for your database password. Enter it when prompted.

## 📝 Step 5: Set Supabase Secrets

Run these commands **one by one** (copy and paste each):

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

## 📝 Step 6: Deploy Edge Functions

Run these commands:

```bash
supabase functions deploy create-checkout-session
```

Wait for it to finish, then:

```bash
supabase functions deploy stripe-webhook
```

Wait for both to deploy successfully.

## 📝 Step 7: Set Up Stripe Webhook

### 7a. Get Your Webhook URL

After deployment, your webhook URL is:
```
https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook
```

### 7b. Create Webhook in Stripe Dashboard

1. Go to **https://dashboard.stripe.com/test/webhooks**
2. Click **"Add endpoint"** button
3. **Endpoint URL:** Paste this:
   ```
   https://nayshuhrgymzcbkbfevp.supabase.co/functions/v1/stripe-webhook
   ```
4. **Description:** `Supabase Webhook Handler`
5. **Events to send:** Click "Select events" and choose:
   - ✅ `checkout.session.completed`
   - ✅ `customer.subscription.updated`
   - ✅ `customer.subscription.deleted`
6. Click **"Add endpoint"**

### 7c. Get Webhook Signing Secret

1. After creating the webhook, click on it in the list
2. Scroll down to **"Signing secret"** section
3. Click **"Reveal"** button
4. Copy the secret (starts with `whsec_`)

### 7d. Add Webhook Secret to Supabase

Run this command (replace `whsec_...` with your actual secret):

```bash
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_YOUR_ACTUAL_SECRET_HERE
```

## 📝 Step 8: Restart Your Dev Server

```bash
# Stop your current server (Ctrl+C or Cmd+C)
# Then start it again:
npm run dev
```

## ✅ Step 9: Test It!

1. Go to **http://localhost:5173/plans**
2. Click **"Subscribe"** on Silver or Gold plan
3. You'll be redirected to Stripe Checkout
4. Use test card: `4242 4242 4242 4242`
5. Any future expiry date (e.g., 12/25)
6. Any CVC (e.g., 123)
7. Complete the checkout
8. You should be redirected back to your app!

## 🎉 Done!

Your Stripe integration is now complete!

---

## 🔍 Verify Everything Works

1. **Check Supabase Table:**
   - Go to Supabase Dashboard → Table Editor → `subscriptions`
   - After a successful payment, you should see a new row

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
- Check your `.env.local` file has all the Stripe keys
- Make sure you restarted the dev server after updating `.env.local`
- Check browser console for errors

**Webhook not receiving events**
- Verify webhook URL is correct in Stripe Dashboard
- Check webhook secret is set in Supabase
- Look at Stripe webhook logs for errors

**Subscription not updating in database**
- Check Supabase Edge Function logs (in Supabase Dashboard)
- Verify webhook events are being received in Stripe
- Check `subscriptions` table for new rows

