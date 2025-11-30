import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { SKU } from '../types';
import { supabaseData } from '../lib/supabaseData';
import BasicTemplate from '../components/templates/Basic';
import StorytellingTemplate from '../components/templates/Storytelling';
import CouponTemplate from '../components/templates/Coupon';
import WineClubTemplate from '../components/templates/WineClub';

export default function PublicSKU() {
  const { slug } = useParams<{ slug: string }>();
  const [sku, setSku] = useState<SKU | null>(null);

  useEffect(() => {
    async function loadSKU() {
      if (!slug) return;
      try {
        const found = await supabaseData.getSKUBySlug(slug);
        if (found) {
          setSku(found);
          // TODO: Increment page view in Supabase analytics table
        }
      } catch (error) {
        console.error('Error loading SKU:', error);
      }
    }
    loadSKU();
  }, [slug]);

  if (!sku) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <p className="text-2xl font-light text-gray-400 mb-2">Experience not found</p>
          <p className="text-sm text-gray-400 font-light">The page you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  const renderTemplate = () => {
    switch (sku.template) {
      case 'basic':
        return <BasicTemplate content={sku.content} />;
      case 'storytelling':
        return <StorytellingTemplate content={sku.content} />;
      case 'coupon':
        return <CouponTemplate content={sku.content} />;
      case 'wineclub':
        return <WineClubTemplate content={sku.content} />;
      default:
        return <BasicTemplate content={sku.content} />;
    }
  };

  return <div className="min-h-screen">{renderTemplate()}</div>;
}

