import { supabase } from './supabaseClient';
import { SKU, TemplateContent } from '../types';

// Export supabase client for direct use
export { supabase };

// Map our template names to experience_type
const TEMPLATE_TO_TYPE: Record<string, string> = {
  'basic': 'product',
  'storytelling': 'storytelling',
  'coupon': 'promotion',
  'wineclub': 'club',
};

// Map experience_type back to template
const TYPE_TO_TEMPLATE: Record<string, string> = {
  'product': 'basic',
  'storytelling': 'storytelling',
  'promotion': 'coupon',
  'club': 'wineclub',
};

// Convert our SKU format to Supabase experiences format
function skuToExperience(sku: SKU, wineryId?: number) {
  const experienceType = TEMPLATE_TO_TYPE[sku.template] || 'product';
  const content = sku.content;

  // Base experience object
  const experience: any = {
    winery_id: wineryId || null,
    experience_type: experienceType,
    wine_name: content.productName || null,
    hero_image_url: content.heroImage || null,
    created_at: sku.createdAt || new Date().toISOString(),
  };

  // Map template-specific fields
  switch (sku.template) {
    case 'basic':
      // Basic template - store description in a field (we'll use origin_story for now)
      experience.origin_story = content.description || null;
      experience.external_product_url = content.ctaLink || null;
      break;

    case 'storytelling':
      experience.origin_story = content.brandStory || content.description || null;
      experience.production_details = content.description || null;
      experience.external_product_url = content.ctaLink || null;
      break;

    case 'coupon':
      experience.promotion_type = 'coupon';
      experience.offer_description = content.description || null;
      experience.offer_sku = content.promoCode || null;
      experience.expiration_date = content.expirationDate || null;
      experience.landing_page_url = content.shopNowLink || content.ctaLink || null;
      experience.hero_image_url = content.heroImage || null;
      break;

    case 'wineclub':
      experience.tasting_notes = content.tastingNotes || null;
      experience.origin_story = content.vineyardStory || null;
      experience.production_details = content.description || null;
      experience.landing_page_url = content.subscriptionCtaLink || content.ctaLink || null;
      // Store food pairings in materials field (comma-separated)
      if (content.foodPairings && Array.isArray(content.foodPairings)) {
        experience.materials = content.foodPairings.join(', ') || null;
      }
      break;
  }

  return experience;
}

// Convert Supabase experience format to our SKU format
function experienceToSKU(exp: any, userId: string): SKU {
  const template = TYPE_TO_TEMPLATE[exp.experience_type] || 'basic';
  
  // Reconstruct content object based on template
  let content: TemplateContent = {
    productName: exp.wine_name || 'Untitled',
    heroImage: exp.hero_image_url || '',
    description: exp.origin_story || exp.production_details || exp.offer_description || '',
    ctaLink: exp.external_product_url || exp.landing_page_url || '',
    brandColor: '#6366f1',
  };

  // Add template-specific fields
  switch (template) {
    case 'storytelling':
      content.brandStory = exp.origin_story || '';
      content.description = exp.production_details || '';
      break;

    case 'coupon':
      content.promoCode = exp.offer_sku || '';
      content.expirationDate = exp.expiration_date || '';
      content.shopNowLink = exp.landing_page_url || '';
      content.ctaLink = exp.landing_page_url || '';
      break;

    case 'wineclub':
      content.tastingNotes = exp.tasting_notes || '';
      content.vineyardStory = exp.origin_story || '';
      content.description = exp.production_details || '';
      content.subscriptionCtaLink = exp.landing_page_url || '';
      content.ctaLink = exp.landing_page_url || '';
      if (exp.materials) {
        content.foodPairings = exp.materials.split(',').map((s: string) => s.trim()).filter(Boolean);
      }
      break;
  }

  // Generate slug from wine_name if we don't have one stored
  const slug = exp.wine_name 
    ? exp.wine_name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    : `experience-${exp.id}`;

  return {
    id: exp.id.toString(),
    userId,
    name: exp.wine_name || 'Untitled Experience',
    slug,
    template: template as any,
    status: 'published', // Assume published since there's no status field
    content,
    createdAt: exp.created_at || new Date().toISOString(),
    updatedAt: exp.created_at || new Date().toISOString(),
  };
}

export const supabaseData = {
  // Save or update an experience
  async saveSKU(sku: SKU, wineryId?: number): Promise<SKU> {
    const experience = skuToExperience(sku, wineryId);
    
    // If updating (sku.id exists and is a number), use update
    if (sku.id && !isNaN(Number(sku.id))) {
      const { data, error } = await supabase
        .from('experiences')
        .update(experience)
        .eq('id', Number(sku.id))
        .select()
        .single();

      if (error) {
        console.error('Error updating experience:', error);
        throw error;
      }

      return experienceToSKU(data, sku.userId);
    } else {
      // Insert new
      const { data, error } = await supabase
        .from('experiences')
        .insert(experience)
        .select()
        .single();

      if (error) {
        console.error('Error creating experience:', error);
        throw error;
      }

      return experienceToSKU(data, sku.userId);
    }
  },

  // Get all experiences for a user (via winery_id)
  async getSKUs(userId: string, wineryId?: number): Promise<SKU[]> {
    let query = supabase.from('experiences').select('*');

    if (wineryId) {
      query = query.eq('winery_id', wineryId);
    } else {
      // If no wineryId, we need to find wineries for this user first
      const { data: wineries } = await supabase
        .from('wineries')
        .select('id')
        .eq('user_id', userId);

      if (wineries && wineries.length > 0) {
        const wineryIds = wineries.map(w => w.id);
        query = query.in('winery_id', wineryIds);
      } else {
        // No wineries found, return empty array
        return [];
      }
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching experiences:', error);
      throw error;
    }

    return (data || []).map(exp => experienceToSKU(exp, userId));
  },

  // Get a single experience by ID
  async getSKUById(id: string): Promise<SKU | null> {
    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .eq('id', Number(id))
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null;
      }
      console.error('Error fetching experience:', error);
      throw error;
    }

    // We need userId - try to get it from winery
    let userId = 'unknown';
    if (data.winery_id) {
      const { data: winery } = await supabase
        .from('wineries')
        .select('user_id')
        .eq('id', data.winery_id)
        .single();
      if (winery?.user_id) {
        userId = winery.user_id;
      }
    }

    return experienceToSKU(data, userId);
  },

  // Get a single experience by slug (for public pages)
  // Since there's no slug field, we'll search by wine_name
  async getSKUBySlug(slug: string): Promise<SKU | null> {
    // Convert slug back to potential wine_name format
    const wineName = slug.split('-').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');

    const { data, error } = await supabase
      .from('experiences')
      .select('*')
      .ilike('wine_name', `%${wineName}%`)
      .limit(1)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        return null;
      }
      console.error('Error fetching experience:', error);
      throw error;
    }

    // Get userId from winery
    let userId = 'public';
    if (data.winery_id) {
      const { data: winery } = await supabase
        .from('wineries')
        .select('user_id')
        .eq('id', data.winery_id)
        .single();
      if (winery?.user_id) {
        userId = winery.user_id;
      }
    }

    return experienceToSKU(data, userId);
  },

  // Delete an experience
  async deleteSKU(skuId: string): Promise<void> {
    const { error } = await supabase
      .from('experiences')
      .delete()
      .eq('id', Number(skuId));

    if (error) {
      console.error('Error deleting experience:', error);
      throw error;
    }
  },

  // Update experience status
  // Note: Your schema doesn't have a status field, so we'll skip this
  // or you could add a status field later
  async updateStatus(skuId: string, status: 'draft' | 'published'): Promise<void> {
    // Since there's no status field in your schema, we'll just update the updated_at
    const { error } = await supabase
      .from('experiences')
      .update({ created_at: new Date().toISOString() })
      .eq('id', Number(skuId));

    if (error) {
      console.error('Error updating status:', error);
      throw error;
    }
  },

  // Helper: Get or create a winery for a user
  async getOrCreateWinery(userId: string): Promise<number | null> {
    // First, try to find existing winery
    const { data: existing } = await supabase
      .from('wineries')
      .select('id')
      .eq('user_id', userId)
      .limit(1)
      .single();

    if (existing) {
      return existing.id;
    }

    // Create a new winery if none exists
    const { data: newWinery, error } = await supabase
      .from('wineries')
      .insert({
        user_id: userId,
        winery_name: 'My Winery',
        contact_name: 'User',
      })
      .select()
      .single();

    if (error) {
      console.error('Error creating winery:', error);
      return null;
    }

    return newWinery.id;
  },
};
