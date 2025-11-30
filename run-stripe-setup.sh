#!/bin/bash

# Stripe Setup Script
# Run this after you've logged in with: supabase login

echo "Setting Stripe secrets..."

supabase secrets set STRIPE_SECRET_KEY=sk_test_YOUR_SECRET_KEY_HERE

supabase secrets set STRIPE_PRICE_SILVER=price_1SZGWRRfDv5GVEPRJzJCHbR0

supabase secrets set STRIPE_PRICE_GOLD=price_1SZGVpRfDv5GVEPR1oCfKsBV

supabase secrets set SITE_URL=http://localhost:5173

echo "Deploying functions..."

supabase functions deploy create-checkout-session

supabase functions deploy stripe-webhook

echo "✅ Done! Now set up the webhook in Stripe Dashboard and add the webhook secret."

