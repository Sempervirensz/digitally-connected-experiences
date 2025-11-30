# Quick Copy-Paste Commands

Copy and paste these commands in order:

## 1. Install Supabase CLI
```bash
npm install -g supabase
```

## 2. Login
```bash
supabase login
```

## 3. Link Project
```bash
supabase link --project-ref nayshuhrgymzcbkbfevp
```

## 4. Set Secrets (run each one)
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

## 5. Deploy Functions
```bash
supabase functions deploy create-checkout-session
```

```bash
supabase functions deploy stripe-webhook
```

## 6. After creating webhook in Stripe, set webhook secret:
```bash
supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_YOUR_WEBHOOK_SECRET_HERE
```

## 7. Restart Dev Server
```bash
npm run dev
```

