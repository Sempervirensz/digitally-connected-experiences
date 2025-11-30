import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../utils/auth';
import { PlanTier } from '../types';
import { createCheckoutSession } from '../lib/stripe';

const PLANS = {
  free: {
    name: 'Free',
    price: 0,
    skuLimit: 1,
    features: ['Basic template', 'Standard hosting'],
  },
  silver: {
    name: 'Silver',
    price: 29,
    skuLimit: 5,
    features: ['All templates', 'Standard hosting'],
  },
  gold: {
    name: 'Gold',
    price: 99,
    skuLimit: 25,
    features: ['All templates', 'Custom domain support', 'Priority support'],
  },
};

export default function PlanSelection() {
  const navigate = useNavigate();
  const user = auth.getCurrentUser();
  const currentPlan = user?.plan || 'free';
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSelectPlan = async (tier: PlanTier) => {
    // Free plan doesn't need payment
    if (tier === 'free') {
      auth.updatePlan(tier);
      navigate('/templates');
      return;
    }

    // Paid plans require Stripe checkout
    if (!user) {
      setError('Please log in to select a plan');
      return;
    }

    setLoading(tier);
    setError(null);

    try {
      await createCheckoutSession(tier, user.id, user.email);
      // User will be redirected to Stripe, so we don't navigate here
    } catch (err: any) {
      console.error('Error creating checkout session:', err);
      setError(err.message || 'Failed to start checkout. Please try again.');
      setLoading(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-light text-gray-900 mb-3 tracking-tight">Choose Your Plan</h1>
        <p className="text-lg text-gray-500 font-light">Select a plan based on how many experiences you want to host</p>
      </div>

      {error && (
        <div className="mb-8 p-6 bg-red-50/50 border border-red-100 rounded-2xl text-red-600 text-sm backdrop-blur-sm text-center">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(PLANS).map(([tier, plan]) => {
          const isCurrent = currentPlan === tier;
          const isLoading = loading === tier;
          return (
            <div
              key={tier}
              className={`bg-white rounded-3xl shadow-sm border p-10 transition-all duration-200 ${
                isCurrent ? 'border-gray-900 ring-1 ring-gray-900' : 'border-gray-100/50 hover:border-gray-200'
              }`}
            >
              <h2 className="text-2xl font-light text-gray-900 mb-4">{plan.name}</h2>
              <div className="mb-6">
                <span className="text-5xl font-light">${plan.price}</span>
                {plan.price > 0 && <span className="text-gray-400 text-xl ml-2">/month</span>}
              </div>
              <ul className="space-y-3 mb-8">
                <li className="text-sm text-gray-600 font-light">{plan.skuLimit} experiences</li>
                {plan.features.map((feature, index) => (
                  <li key={index} className="text-sm text-gray-500 font-light">{feature}</li>
                ))}
              </ul>
              <button
                onClick={() => handleSelectPlan(tier as PlanTier)}
                disabled={isCurrent || isLoading}
                className={`w-full py-4 px-6 rounded-2xl font-medium text-sm tracking-wide transition-all duration-200 ${
                  isCurrent
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : isLoading
                    ? 'bg-gray-400 text-white cursor-wait'
                    : 'bg-gray-900 text-white hover:bg-gray-800 shadow-sm hover:shadow-md'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : isCurrent ? (
                  'Current Plan'
                ) : plan.price === 0 ? (
                  'Select Plan'
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

