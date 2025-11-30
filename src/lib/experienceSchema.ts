// Schema definition matching the Supabase experiences table
export interface ExperienceFormData {
  experience_type: string; // Required
  wine_name?: string;
  hero_image_url?: string;
  workshop_image_url?: string;
  materials?: string;
  care_instructions?: string;
  short_video_url?: string;
  origin_story?: string;
  production_details?: string;
  tasting_notes?: string;
  awards_reviews?: string;
  production_steps?: string;
  step_coordinates?: string;
  gallery_media?: string;
  product_details?: string;
  external_product_url?: string;
  promotion_type?: string;
  offer_description?: string;
  target_audience?: string;
  expiration_date?: string; // date format
  redemption_method?: string;
  terms_conditions?: string;
  promo_images?: string;
  offer_sku?: string;
  landing_page_url?: string;
  tiers_pricing?: string;
  member_benefits?: string;
  shipment_frequency?: string;
  welcome_message?: string;
  unique_positioning?: string;
  club_media?: string;
}

// Field definitions organized by experience type
export interface FieldDefinition {
  key: keyof ExperienceFormData;
  label: string;
  type: 'text' | 'textarea' | 'url' | 'date' | 'email';
  required?: boolean;
  placeholder?: string;
  rows?: number;
  experienceTypes?: string[]; // Which experience types show this field
}

// All fields that can be edited
export const EXPERIENCE_FIELDS: FieldDefinition[] = [
  // Common fields (all experience types)
  {
    key: 'wine_name',
    label: 'Wine/Product Name',
    type: 'text',
    placeholder: 'Enter wine or product name',
  },
  {
    key: 'hero_image_url',
    label: 'Hero Image URL',
    type: 'url',
    placeholder: 'https://example.com/image.jpg',
  },
  {
    key: 'origin_story',
    label: 'Origin Story',
    type: 'textarea',
    rows: 6,
    placeholder: 'Tell the story behind this product...',
  },
  {
    key: 'external_product_url',
    label: 'External Product URL',
    type: 'url',
    placeholder: 'https://example.com/product',
  },

  // Product/Workshop fields
  {
    key: 'workshop_image_url',
    label: 'Workshop Image URL',
    type: 'url',
    placeholder: 'https://example.com/workshop.jpg',
    experienceTypes: ['product'],
  },
  {
    key: 'materials',
    label: 'Materials',
    type: 'textarea',
    rows: 4,
    placeholder: 'List materials or ingredients...',
    experienceTypes: ['product', 'club'],
  },
  {
    key: 'care_instructions',
    label: 'Care Instructions',
    type: 'textarea',
    rows: 4,
    placeholder: 'How to care for this product...',
    experienceTypes: ['product'],
  },
  {
    key: 'short_video_url',
    label: 'Short Video URL',
    type: 'url',
    placeholder: 'https://example.com/video.mp4',
    experienceTypes: ['product', 'storytelling'],
  },
  {
    key: 'production_details',
    label: 'Production Details',
    type: 'textarea',
    rows: 6,
    placeholder: 'Details about how this was made...',
    experienceTypes: ['product', 'storytelling', 'club'],
  },
  {
    key: 'tasting_notes',
    label: 'Tasting Notes',
    type: 'textarea',
    rows: 6,
    placeholder: 'Rich, full-bodied with notes of...',
    experienceTypes: ['product', 'club'],
  },
  {
    key: 'awards_reviews',
    label: 'Awards & Reviews',
    type: 'textarea',
    rows: 4,
    placeholder: 'Awards, ratings, or reviews...',
    experienceTypes: ['product', 'storytelling'],
  },
  {
    key: 'production_steps',
    label: 'Production Steps',
    type: 'textarea',
    rows: 6,
    placeholder: 'Step-by-step production process...',
    experienceTypes: ['product', 'storytelling'],
  },
  {
    key: 'step_coordinates',
    label: 'Step Coordinates',
    type: 'text',
    placeholder: 'Geographic coordinates or locations',
    experienceTypes: ['product', 'storytelling'],
  },
  {
    key: 'gallery_media',
    label: 'Gallery Media URLs (comma-separated)',
    type: 'textarea',
    rows: 3,
    placeholder: 'https://example.com/img1.jpg, https://example.com/img2.jpg',
    experienceTypes: ['product', 'storytelling', 'club'],
  },
  {
    key: 'product_details',
    label: 'Product Details',
    type: 'textarea',
    rows: 4,
    placeholder: 'Additional product specifications...',
    experienceTypes: ['product'],
  },

  // Promotion/Coupon fields
  {
    key: 'promotion_type',
    label: 'Promotion Type',
    type: 'text',
    placeholder: 'coupon, discount, sale, etc.',
    experienceTypes: ['promotion'],
  },
  {
    key: 'offer_description',
    label: 'Offer Description',
    type: 'textarea',
    rows: 4,
    placeholder: 'Describe the promotion or offer...',
    experienceTypes: ['promotion'],
  },
  {
    key: 'target_audience',
    label: 'Target Audience',
    type: 'text',
    placeholder: 'Who is this promotion for?',
    experienceTypes: ['promotion'],
  },
  {
    key: 'expiration_date',
    label: 'Expiration Date',
    type: 'date',
    experienceTypes: ['promotion'],
  },
  {
    key: 'redemption_method',
    label: 'Redemption Method',
    type: 'text',
    placeholder: 'How to redeem this offer...',
    experienceTypes: ['promotion'],
  },
  {
    key: 'terms_conditions',
    label: 'Terms & Conditions',
    type: 'textarea',
    rows: 4,
    placeholder: 'Terms and conditions for this offer...',
    experienceTypes: ['promotion'],
  },
  {
    key: 'promo_images',
    label: 'Promo Images URLs (comma-separated)',
    type: 'textarea',
    rows: 3,
    placeholder: 'https://example.com/promo1.jpg, https://example.com/promo2.jpg',
    experienceTypes: ['promotion'],
  },
  {
    key: 'offer_sku',
    label: 'Offer SKU/Code',
    type: 'text',
    placeholder: 'SAVE20, WINTER2024, etc.',
    experienceTypes: ['promotion'],
  },
  {
    key: 'landing_page_url',
    label: 'Landing Page URL',
    type: 'url',
    placeholder: 'https://example.com/landing',
    experienceTypes: ['promotion', 'club'],
  },

  // Club fields
  {
    key: 'tiers_pricing',
    label: 'Tiers & Pricing',
    type: 'textarea',
    rows: 4,
    placeholder: 'Membership tiers and pricing information...',
    experienceTypes: ['club'],
  },
  {
    key: 'member_benefits',
    label: 'Member Benefits',
    type: 'textarea',
    rows: 6,
    placeholder: 'What benefits do members receive?',
    experienceTypes: ['club'],
  },
  {
    key: 'shipment_frequency',
    label: 'Shipment Frequency',
    type: 'text',
    placeholder: 'Monthly, Quarterly, etc.',
    experienceTypes: ['club'],
  },
  {
    key: 'welcome_message',
    label: 'Welcome Message',
    type: 'textarea',
    rows: 4,
    placeholder: 'Welcome message for new members...',
    experienceTypes: ['club'],
  },
  {
    key: 'unique_positioning',
    label: 'Unique Positioning',
    type: 'textarea',
    rows: 4,
    placeholder: 'What makes this club unique?',
    experienceTypes: ['club'],
  },
  {
    key: 'club_media',
    label: 'Club Media URLs (comma-separated)',
    type: 'textarea',
    rows: 3,
    placeholder: 'https://example.com/club1.jpg, https://example.com/club2.jpg',
    experienceTypes: ['club'],
  },
];

// Map template names to experience_type
export const TEMPLATE_TO_EXPERIENCE_TYPE: Record<string, string> = {
  'basic': 'product',
  'storytelling': 'storytelling',
  'coupon': 'promotion',
  'wineclub': 'club',
};

// Get fields for a specific experience type
export function getFieldsForExperienceType(experienceType: string): FieldDefinition[] {
  return EXPERIENCE_FIELDS.filter(field => {
    // Show field if it has no experienceTypes restriction, or if it matches
    return !field.experienceTypes || field.experienceTypes.includes(experienceType);
  });
}

