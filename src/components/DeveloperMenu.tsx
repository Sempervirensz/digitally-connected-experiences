import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { auth } from '../utils/auth';
import { storage } from '../utils/storage';

interface PageInfo {
  path: string;
  name: string;
  description: string;
  requiresAuth?: boolean;
}

const PAGES: PageInfo[] = [
  { path: '/login', name: 'Login', description: 'User authentication' },
  { path: '/signup', name: 'Signup', description: 'Create new account' },
  { path: '/', name: 'Dashboard', description: 'Main dashboard - view all SKUs', requiresAuth: true },
  { path: '/plans', name: 'Plan Selection', description: 'Choose subscription plan', requiresAuth: true },
  { path: '/templates', name: 'Template Selection', description: 'Choose a template for your SKU', requiresAuth: true },
  { path: '/content', name: 'Content Form', description: 'Fill in SKU data', requiresAuth: true },
  { path: '/preview', name: 'Preview', description: 'Preview your experience before publishing', requiresAuth: true },
  { path: '/published', name: 'Published', description: 'Success screen after publishing', requiresAuth: true },
  { path: '/analytics/:id', name: 'Analytics', description: 'View analytics for a SKU', requiresAuth: true },
  { path: '/sku/:slug', name: 'Public SKU', description: 'Public view of published experience' },
];

const FLOW = [
  { from: 'Login/Signup', to: 'Dashboard', description: 'After authentication' },
  { from: 'Dashboard', to: 'Plan Selection', description: 'Choose plan (if needed)' },
  { from: 'Dashboard', to: 'Template Selection', description: 'Create new experience' },
  { from: 'Plan Selection', to: 'Template Selection', description: 'After selecting plan' },
  { from: 'Template Selection', to: 'Content Form', description: 'After selecting template' },
  { from: 'Content Form', to: 'Preview', description: 'After filling content' },
  { from: 'Preview', to: 'Published', description: 'After publishing' },
  { from: 'Preview', to: 'Content Form', description: 'Edit content' },
  { from: 'Dashboard', to: 'Preview', description: 'View existing SKU' },
  { from: 'Dashboard', to: 'Analytics', description: 'View SKU analytics' },
  { from: 'Published', to: 'Public SKU', description: 'View live experience' },
];

export default function DeveloperMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(auth.getCurrentUser());
  const location = useLocation();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Toggle with Ctrl/Cmd + Shift + D
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'D') {
        setIsOpen(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  useEffect(() => {
    setUser(auth.getCurrentUser());
  }, [location]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gray-900 text-white px-6 py-3 rounded-2xl shadow-lg hover:bg-gray-800 z-[9999] font-medium text-sm tracking-wide transition-all duration-200"
        title="Developer Menu (Ctrl/Cmd + Shift + D)"
      >
        🔧 Dev Menu
      </button>
    );
  }

  const skus = user ? storage.getSKUs(user.id) : [];
  const currentPath = location.pathname;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-100/50 max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-gray-900 text-white p-6 flex items-center justify-between">
          <h2 className="text-2xl font-light tracking-tight">Developer Menu</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:text-gray-300 transition-colors text-lg font-light"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Pages List */}
            <div>
              <h3 className="text-xl font-light text-gray-900 mb-6 tracking-tight">All Pages</h3>
              <div className="space-y-3">
                {PAGES.map((page) => {
                  const isCurrent = currentPath === page.path || 
                    (page.path.includes(':') && currentPath.startsWith(page.path.split(':')[0]));
                  const canAccess = !page.requiresAuth || user;
                  
                  return (
                    <div
                      key={page.path}
                      className={`p-5 border rounded-2xl transition-all duration-200 ${
                        isCurrent ? 'border-gray-900 bg-gray-50/50' : 'border-gray-100 hover:border-gray-200'
                      } ${!canAccess ? 'opacity-50' : ''}`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-light text-gray-900">{page.name}</span>
                            {isCurrent && (
                              <span className="text-xs bg-gray-900 text-white px-2.5 py-1 rounded-full font-medium uppercase tracking-wider">
                                Current
                              </span>
                            )}
                            {page.requiresAuth && !user && (
                              <span className="text-xs bg-yellow-50 text-yellow-700 px-2.5 py-1 rounded-full font-medium uppercase tracking-wider border border-yellow-100">
                                Auth Required
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-500 font-light mb-2">{page.description}</p>
                          <code className="text-xs text-gray-400 font-mono">{page.path}</code>
                        </div>
                        {canAccess && (
                          <button
                            onClick={() => {
                              if (page.path.includes(':id')) {
                                // For analytics, try to use first SKU or create a test one
                                if (user && skus.length > 0) {
                                  window.location.href = `/analytics/${skus[0].id}`;
                                } else {
                                  alert('Create a SKU first to view analytics, or use the dashboard.');
                                }
                              } else if (page.path.includes(':slug')) {
                                // For public SKU, try to use first published SKU or create a test one
                                const published = skus.find(s => s.status === 'published');
                                if (published) {
                                  window.location.href = `/sku/${published.slug}`;
                                } else {
                                  alert('Publish a SKU first to view the public page, or use the dashboard.');
                                }
                              } else {
                                window.location.href = page.path;
                              }
                            }}
                            className="ml-3 text-gray-900 hover:text-gray-600 text-sm font-light transition-colors"
                          >
                            Go →
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Flow Diagram */}
            <div>
              <h3 className="text-xl font-light text-gray-900 mb-6 tracking-tight">Navigation Flow</h3>
              <div className="space-y-3">
                {FLOW.map((flow, index) => (
                  <div key={index} className="p-4 border border-gray-100 rounded-2xl hover:border-gray-200 transition-all duration-200">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-light text-gray-700">{flow.from}</span>
                      <span className="text-gray-400">→</span>
                      <span className="font-light text-gray-900">{flow.to}</span>
                    </div>
                    <p className="text-sm text-gray-500 font-light">{flow.description}</p>
                  </div>
                ))}
              </div>

              {/* User Info */}
              <div className="mt-8 p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                <h4 className="font-light text-gray-900 mb-4 tracking-tight">Current State</h4>
                <div className="space-y-2 text-sm">
                  <p className="font-light">
                    <span className="text-gray-500">User:</span>{' '}
                    <span className="font-mono text-gray-900">{user?.email || 'Not logged in'}</span>
                  </p>
                  <p className="font-light">
                    <span className="text-gray-500">Plan:</span>{' '}
                    <span className="capitalize text-gray-900">{user?.plan || 'N/A'}</span>
                  </p>
                  <p className="font-light">
                    <span className="text-gray-500">SKUs:</span>{' '}
                    <span className="text-gray-900">{skus.length}</span>
                  </p>
                  <p className="font-light">
                    <span className="text-gray-500">Current Route:</span>{' '}
                    <span className="font-mono text-gray-900">{currentPath}</span>
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="mt-6 p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
                <h4 className="font-light text-gray-900 mb-4 tracking-tight">Quick Actions</h4>
                <div className="space-y-2">
                  {!user ? (
                    <>
                      <Link
                        to="/login"
                        className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                      >
                        → Login to test authenticated pages
                      </Link>
                      <Link
                        to="/test-data"
                        className="block text-sm text-gray-900 hover:text-gray-700 font-medium transition-colors"
                      >
                        → Create Test Data (Auto-login + Sample SKUs)
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/"
                        className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                      >
                        → Go to Dashboard
                      </Link>
                      {skus.length > 0 ? (
                        <>
                          <Link
                            to={`/preview?id=${skus[0].id}`}
                            className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                          >
                            → Preview first SKU
                          </Link>
                          <Link
                            to={`/analytics/${skus[0].id}`}
                            className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                          >
                            → View Analytics
                          </Link>
                          {skus.find(s => s.status === 'published') && (
                            <Link
                              to={`/sku/${skus.find(s => s.status === 'published')!.slug}`}
                              target="_blank"
                              className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                            >
                              → View Published SKU
                            </Link>
                          )}
                        </>
                      ) : (
                        <Link
                          to="/templates"
                          className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                        >
                          → Create your first SKU
                        </Link>
                      )}
                      <Link
                        to="/test-data"
                        className="block text-sm text-gray-700 hover:text-gray-900 font-light transition-colors"
                      >
                        → Create More Test Data
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 p-6 bg-gray-50/50">
          <p className="text-sm text-gray-500 font-light">
            Press <kbd className="px-2.5 py-1 bg-white border border-gray-200 rounded-lg text-xs font-mono">Ctrl/Cmd + Shift + D</kbd> to toggle this menu
          </p>
        </div>
      </div>
    </div>
  );
}

