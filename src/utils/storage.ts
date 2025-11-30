import { User, SKU, Analytics } from '../types';

const STORAGE_KEYS = {
  USER: 'dce_user',
  SKUS: 'dce_skus',
  ANALYTICS: 'dce_analytics',
} as const;

export const storage = {
  // User
  getUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  setUser: (user: User): void => {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  },

  clearUser: (): void => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  // SKUs
  getSKUs: (userId: string): SKU[] => {
    const allSKUs = localStorage.getItem(STORAGE_KEYS.SKUS);
    const skus: SKU[] = allSKUs ? JSON.parse(allSKUs) : [];
    return skus.filter((sku: SKU) => sku.userId === userId);
  },

  getAllSKUs: (): SKU[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SKUS);
    return data ? JSON.parse(data) : [];
  },

  saveSKU: (sku: SKU): void => {
    const allSKUs = storage.getAllSKUs();
    const index = allSKUs.findIndex((s: SKU) => s.id === sku.id);
    if (index >= 0) {
      allSKUs[index] = sku;
    } else {
      allSKUs.push(sku);
    }
    localStorage.setItem(STORAGE_KEYS.SKUS, JSON.stringify(allSKUs));
  },

  deleteSKU: (skuId: string): void => {
    const allSKUs = storage.getAllSKUs();
    const filtered = allSKUs.filter((s: SKU) => s.id !== skuId);
    localStorage.setItem(STORAGE_KEYS.SKUS, JSON.stringify(filtered));
  },

  getSKU: (slug: string): SKU | null => {
    const allSKUs = storage.getAllSKUs();
    return allSKUs.find((s: SKU) => s.slug === slug && s.status === 'published') || null;
  },

  // Analytics
  getAnalytics: (skuId: string): Analytics => {
    const allAnalytics = localStorage.getItem(STORAGE_KEYS.ANALYTICS);
    const analytics: Analytics[] = allAnalytics ? JSON.parse(allAnalytics) : [];
    const existing = analytics.find(a => a.skuId === skuId);
    
    if (existing) {
      return existing;
    }

    // Create default analytics
    const defaultAnalytics: Analytics = {
      skuId,
      pageViews: Math.floor(Math.random() * 1000),
      clicks: Math.floor(Math.random() * 100),
      engagementScore: Math.floor(Math.random() * 30 + 70),
    };

    analytics.push(defaultAnalytics);
    localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(analytics));
    return defaultAnalytics;
  },

  incrementPageView: (skuId: string): void => {
    const allAnalytics = localStorage.getItem(STORAGE_KEYS.ANALYTICS);
    const analytics: Analytics[] = allAnalytics ? JSON.parse(allAnalytics) : [];
    const index = analytics.findIndex(a => a.skuId === skuId);
    
    if (index >= 0) {
      analytics[index].pageViews += 1;
      analytics[index].engagementScore = Math.min(100, analytics[index].engagementScore + 0.5);
    } else {
      analytics.push({
        skuId,
        pageViews: 1,
        clicks: 0,
        engagementScore: 70,
      });
    }
    
    localStorage.setItem(STORAGE_KEYS.ANALYTICS, JSON.stringify(analytics));
  },
};

