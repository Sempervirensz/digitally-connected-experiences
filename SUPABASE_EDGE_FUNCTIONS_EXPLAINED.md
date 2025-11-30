# What Are Supabase Edge Functions?

## 🎯 Simple Explanation

**Supabase Edge Functions** are like mini backend servers that run in the cloud. They let you:
- Run server-side code (like processing Stripe payments)
- Keep secrets safe (like your Stripe secret key)
- Handle webhooks from external services (like Stripe)

Think of them as **API endpoints** that run on Supabase's servers instead of your own.

## 🔧 Why We Need Them for Stripe

1. **Security**: Your Stripe secret key must NEVER be in your frontend code
2. **Webhooks**: Stripe needs to send events to a secure backend
3. **Server-side Logic**: Creating checkout sessions requires server-side code

## 📁 What We Created

### 1. `create-checkout-session` Function
- **What it does:** Creates a Stripe Checkout session when user clicks "Subscribe"
- **Location:** `supabase/functions/create-checkout-session/index.ts`
- **When it runs:** When user selects a paid plan

### 2. `stripe-webhook` Function
- **What it does:** Receives events from Stripe (payment completed, subscription canceled, etc.)
- **Location:** `supabase/functions/stripe-webhook/index.ts`
- **When it runs:** Automatically when Stripe sends events

## 🚀 How They Work

```
User clicks "Subscribe"
    ↓
Frontend calls: create-checkout-session function
    ↓
Function creates Stripe Checkout session
    ↓
User redirected to Stripe payment page
    ↓
User completes payment
    ↓
Stripe sends webhook to: stripe-webhook function
    ↓
Function updates database with subscription info
```

## 📝 Files Created

- `supabase/functions/create-checkout-session/index.ts` - Creates checkout
- `supabase/functions/stripe-webhook/index.ts` - Handles webhooks

These are ready to deploy once you have your Stripe keys!

