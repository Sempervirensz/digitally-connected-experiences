# Stripe Keys You Need to Provide

## 🔑 Keys from Stripe Dashboard

### 1. Publishable Key (Public - Safe for Frontend)
- **Where to find:** https://dashboard.stripe.com/test/apikeys
- **Format:** Starts with `pk_test_` (test mode) or `pk_live_` (production)
- **Used in:** `.env.local` file as `VITE_STRIPE_PUBLISHABLE_KEY`
- **Example:** `pk_test_51AbCdEfGhIjKlMnOpQrStUvWxYz1234567890`

### 2. Secret Key (Private - Backend Only)
- **Where to find:** https://dashboard.stripe.com/test/apikeys
- **Format:** Starts with `sk_test_` (test mode) or `sk_live_` (production)
- **Used in:** Supabase Edge Functions (as a secret)
- **Example:** `sk_test_51AbCdEfGhIjKlMnOpQrStUvWxYz1234567890`

### 3. Price IDs (From Your Products)
- **Where to find:** Stripe Dashboard → Products → Click on your product → Copy "Price ID"
- **Format:** Starts with `price_`
- **You need 2 Price IDs:**
  - Silver Plan Price ID (for $29/month)
  - Gold Plan Price ID (for $99/month)
- **Example:** `price_1AbCdEfGhIjKlMnOpQrStUv`

### 4. Webhook Signing Secret (After Setting Up Webhook)
- **Where to find:** After creating webhook endpoint in Stripe Dashboard
- **Format:** Starts with `whsec_`
- **Used in:** Supabase Edge Functions (as a secret)
- **Example:** `whsec_1234567890abcdefghijklmnopqrstuvwxyz`

---

## 📋 Quick Checklist

When you're ready, provide me with:
- [ ] Publishable Key (`pk_test_...`)
- [ ] Secret Key (`sk_test_...`)
- [ ] Silver Plan Price ID (`price_...`)
- [ ] Gold Plan Price ID (`price_...`)
- [ ] Webhook Secret (`whsec_...`) - *We'll set this up together*

---

## 🔒 Security Notes

- ✅ **Publishable Key** - Safe to put in `.env.local` (it's public)
- ❌ **Secret Key** - NEVER put in `.env.local` or commit to Git
- ❌ **Webhook Secret** - NEVER put in `.env.local` or commit to Git
- ✅ **Price IDs** - Safe to put in `.env.local` (they're just identifiers)

