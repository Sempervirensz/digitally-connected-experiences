import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { storage } from '../utils/storage';
import { Analytics as AnalyticsType, SKU } from '../types';

export default function Analytics() {
  const { id } = useParams<{ id: string }>();
  const [analytics, setAnalytics] = useState<AnalyticsType | null>(null);
  const [sku, setSku] = useState<SKU | null>(null);

  useEffect(() => {
    if (!id) return;

    const allSKUs = storage.getAllSKUs();
    const found = allSKUs.find(s => s.id === id);
    if (found) {
      setSku(found);
      const analyticsData = storage.getAnalytics(id);
      setAnalytics(analyticsData);
    }
  }, [id]);

  if (!analytics || !sku) {
    return (
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="text-center py-12">
          <p className="text-gray-400 font-light">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
      <div className="mb-12">
        <Link to="/" className="text-gray-500 hover:text-gray-900 mb-6 inline-block font-light text-sm transition-colors">
          ← Back to Dashboard
        </Link>
        <h1 className="text-5xl font-light text-gray-900 mb-3 tracking-tight">{sku.name}</h1>
        <p className="text-lg text-gray-500 font-light">Analytics & Performance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-8">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Page Views</h3>
          <p className="text-5xl font-light text-gray-900 mb-2">{analytics.pageViews}</p>
          <p className="text-sm text-gray-400 font-light">Total views</p>
        </div>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-8">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Clicks</h3>
          <p className="text-5xl font-light text-gray-900 mb-2">{analytics.clicks}</p>
          <p className="text-sm text-gray-400 font-light">Total clicks</p>
        </div>
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-8">
          <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Engagement</h3>
          <p className="text-5xl font-light text-gray-900 mb-2">{analytics.engagementScore.toFixed(1)}</p>
          <p className="text-sm text-gray-400 font-light">Out of 100</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-10">
        <h2 className="text-2xl font-light text-gray-900 mb-8">Performance</h2>
        <div className="h-64 flex items-end justify-between gap-3">
          {Array.from({ length: 7 }).map((_, i) => {
            const value = Math.floor(Math.random() * 50 + 10);
            return (
              <div key={i} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gray-900 rounded-t-2xl transition-all duration-300 hover:bg-gray-800"
                  style={{ height: `${value}%`, minHeight: '20px' }}
                />
                <span className="text-xs text-gray-400 mt-3 font-light">
                  {new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

