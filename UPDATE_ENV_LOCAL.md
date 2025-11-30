# Update Your .env.local File

Add these lines to your `.env.local` file (keep your existing Supabase keys):

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51SQ0j9RfDv5GVEPRdLrDP72sBVK5l6S8pjuU1OO9sFxaXRp6QcDhGFy84pxDD37Ajmjf36JIJk7GragUYiDhc0Sc00lCasqSAz
VITE_STRIPE_PRICE_SILVER=price_1SZGWRRfDv5GVEPRJzJCHbR0
VITE_STRIPE_PRICE_GOLD=price_1SZGVpRfDv5GVEPR1oCfKsBV
```

Your complete `.env.local` should look like:

```env
VITE_SUPABASE_URL=https://nayshuhrgymzcbkbfevp.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51SQ0j9RfDv5GVEPRdLrDP72sBVK5l6S8pjuU1OO9sFxaXRp6QcDhGFy84pxDD37Ajmjf36JIJk7GragUYiDhc0Sc00lCasqSAz
VITE_STRIPE_PRICE_SILVER=price_1SZGWRRfDv5GVEPRJzJCHbR0
VITE_STRIPE_PRICE_GOLD=price_1SZGVpRfDv5GVEPR1oCfKsBV
```

**After updating, restart your dev server!**

