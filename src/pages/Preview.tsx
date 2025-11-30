import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SKU } from '../types';
import { supabaseData } from '../lib/supabaseData';
import BasicTemplate from '../components/templates/Basic';
import StorytellingTemplate from '../components/templates/Storytelling';
import CouponTemplate from '../components/templates/Coupon';
import WineClubTemplate from '../components/templates/WineClub';

export default function Preview() {
  const [searchParams] = useSearchParams();
  const skuId = searchParams.get('id');
  const navigate = useNavigate();
  const [sku, setSku] = useState<SKU | null>(null);

  useEffect(() => {
    async function loadSKU() {
      if (!skuId) {
        navigate('/');
        return;
      }

      try {
        const found = await supabaseData.getSKUById(skuId);
        if (found) {
          setSku(found);
        } else {
          navigate('/');
        }
      } catch (error) {
        console.error('Error loading SKU:', error);
        navigate('/');
      }
    }
    loadSKU();
  }, [skuId, navigate]);

  const handlePublish = async () => {
    if (!sku) return;
    try {
      await supabaseData.updateStatus(sku.id, 'published');
      const updated: SKU = { ...sku, status: 'published', updatedAt: new Date().toISOString() };
      setSku(updated);
      navigate(`/published?slug=${sku.slug}`);
    } catch (error) {
      console.error('Error publishing:', error);
      alert('Failed to publish. Check console for details.');
    }
  };

  if (!sku) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="text-center py-12">
          <p className="text-gray-400 font-light">Loading...</p>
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

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-light text-gray-900 mb-2 tracking-tight">Preview</h1>
          <p className="text-lg text-gray-500 font-light">
            {sku.name} • <span className="capitalize">{sku.status}</span>
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/content?template=${sku.template}&edit=${sku.id}`)}
            className="px-6 py-3 border border-gray-200 rounded-2xl hover:bg-gray-50 font-light text-sm transition-all duration-200"
          >
            Edit
          </button>
          {sku.status === 'draft' && (
            <button
              onClick={handlePublish}
              className="px-6 py-3 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 font-medium text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200"
            >
              Publish
            </button>
          )}
          {sku.status === 'published' && (
            <a
              href={`/sku/${sku.slug}`}
              target="_blank"
              className="px-6 py-3 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 font-medium text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200"
            >
              View Live
            </a>
          )}
        </div>
      </div>

      <div className="border-2 border-gray-200 rounded-3xl overflow-hidden shadow-sm">
        {renderTemplate()}
      </div>
    </div>
  );
}

