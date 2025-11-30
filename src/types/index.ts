export type PlanTier = 'free' | 'silver' | 'gold';

export interface User {
  id: string;
  email: string;
  plan: PlanTier;
  createdAt: string;
}

export interface SKU {
  id: string;
  userId: string;
  name: string;
  slug: string;
  template: string;
  status: 'draft' | 'published';
  content: TemplateContent;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateContent {
  productName: string;
  heroImage: string;
  description: string;
  ctaText?: string;
  ctaLink?: string;
  brandColor?: string;
  // Storytelling
  brandStory?: string;
  quote?: string;
  narrativeSections?: Array<{
    image: string;
    text: string;
    alignment: 'left' | 'right';
  }>;
  // Coupon
  promoCode?: string;
  discountAmount?: string;
  expirationDate?: string;
  redeemButtonText?: string;
  shopNowText?: string;
  shopNowLink?: string;
  // Wine Club
  tastingNotes?: string;
  vineyardStory?: string;
  foodPairings?: string[];
  subscriptionCtaText?: string;
  subscriptionCtaLink?: string;
}

export interface Template {
  id: string;
  name: string;
  displayName: string;
  description: string;
  tierRequired: PlanTier;
}

export interface Analytics {
  skuId: string;
  pageViews: number;
  clicks: number;
  engagementScore: number;
}

