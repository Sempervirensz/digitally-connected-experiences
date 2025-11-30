import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../utils/auth';
import { storage } from '../utils/storage';
import { SKU } from '../types';
import { generateId, slugify } from '../utils/helpers';

// This page creates test data so you can see all pages
export default function TestData() {
  const navigate = useNavigate();

  useEffect(() => {
    const user = auth.getCurrentUser();
    if (!user) {
      // Create a test user
      const testUser = auth.signup('test@example.com', 'password123');
      auth.updatePlan('silver'); // Upgrade to silver to see all templates
    }

    // Create test SKUs if they don't exist
    const currentUser = auth.getCurrentUser();
    if (currentUser) {
      const existingSKUs = storage.getSKUs(currentUser.id);
      
      if (existingSKUs.length === 0) {
        // Create a basic SKU
        const basicSKU: SKU = {
          id: generateId(),
          userId: currentUser.id,
          name: 'Test Product - Basic',
          slug: slugify('test-product-basic'),
          template: 'basic',
          status: 'published',
          content: {
            productName: 'Test Product - Basic',
            heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
            description: 'This is a test product using the Basic template. You can see how it looks when published.',
            ctaText: 'Learn More',
            ctaLink: 'https://example.com',
            brandColor: '#6366f1',
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        // Create a storytelling SKU (draft)
        const storytellingSKU: SKU = {
          id: generateId(),
          userId: currentUser.id,
          name: 'Test Product - Storytelling',
          slug: slugify('test-product-storytelling'),
          template: 'storytelling',
          status: 'draft',
          content: {
            productName: 'Test Product - Storytelling',
            heroImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
            description: 'This is a test product using the Storytelling template.',
            brandStory: 'This is our brand story. We started with a vision to create amazing products that tell a story.',
            quote: 'Quality is not an act, it is a habit.',
            ctaText: 'Learn More',
            ctaLink: 'https://example.com',
            brandColor: '#6366f1',
          },
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        storage.saveSKU(basicSKU);
        storage.saveSKU(storytellingSKU);

        // Create analytics for the published SKU
        storage.getAnalytics(basicSKU.id);
      }
    }

    // Redirect to dashboard
    navigate('/');
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center">
        <p className="text-2xl font-light text-gray-400 mb-2">Creating test data...</p>
        <p className="text-sm text-gray-400 font-light">Redirecting to dashboard...</p>
      </div>
    </div>
  );
}

