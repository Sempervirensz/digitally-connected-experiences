import { useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';

export default function Published() {
  const [searchParams] = useSearchParams();
  const slug = searchParams.get('slug');
  const navigate = useNavigate();

  useEffect(() => {
    if (!slug) {
      navigate('/');
    }
  }, [slug, navigate]);

  if (!slug) return null;

  const url = `${window.location.origin}/sku/${slug}`;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-12 text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-5xl font-light text-gray-900 mb-3 tracking-tight">Published</h1>
            <p className="text-lg text-gray-500 font-light">Your digital experience is now live</p>
          </div>

          <div className="mb-8 p-6 bg-gray-50/50 rounded-2xl border border-gray-100">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-3 font-medium">Your URL</p>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={url}
                readOnly
                className="flex-1 px-4 py-3 bg-white border border-gray-200 rounded-2xl text-sm font-light text-gray-900"
              />
              <button
                onClick={() => navigator.clipboard.writeText(url)}
                className="px-6 py-3 bg-gray-900 text-white rounded-2xl hover:bg-gray-800 font-medium text-sm tracking-wide shadow-sm hover:shadow-md transition-all duration-200"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-gray-900 text-white rounded-2xl font-medium text-sm tracking-wide hover:bg-gray-800 shadow-sm hover:shadow-md transition-all duration-200"
            >
              View Live Experience
            </a>
            <Link
              to="/"
              className="px-8 py-4 border border-gray-200 rounded-2xl hover:bg-gray-50 font-light text-sm transition-all duration-200"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

