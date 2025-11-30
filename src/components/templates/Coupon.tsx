import { TemplateContent } from '../../types';

interface CouponTemplateProps {
  content: TemplateContent;
}

export default function CouponTemplate({ content }: CouponTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="relative w-full h-[60vh] min-h-[450px]">
        {content.heroImage && (
          <img
            src={content.heroImage}
            alt={content.productName}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="text-6xl md:text-8xl font-light mb-4 tracking-tight">
              {content.productName || 'Special Offer'}
            </h1>
            {content.discountAmount && (
              <p className="text-3xl md:text-4xl font-light mt-4">
                {content.discountAmount}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-12 md:p-16 text-center">
          <h2 className="text-4xl font-light text-gray-900 mb-8 tracking-tight">
            {content.description || 'Limited Time Offer'}
          </h2>

          <div className="my-10 p-10 bg-gray-50/50 border-2 border-dashed rounded-3xl border-gray-300">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-4 font-medium">Your Promo Code</p>
            <p className="text-6xl font-light text-gray-900 tracking-tight">
              {content.promoCode || 'SAVE20'}
            </p>
          </div>

          {content.expirationDate && (
            <p className="text-sm text-gray-400 mb-8 font-light">
              Expires: {new Date(content.expirationDate).toLocaleDateString()}
            </p>
          )}

          <div className="space-y-4">
            <button
              className="w-full px-10 py-4 bg-gray-900 text-white rounded-2xl font-medium text-sm tracking-wide hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
              onClick={() => {
                navigator.clipboard.writeText(content.promoCode || '');
                alert('Promo code copied to clipboard!');
              }}
            >
              {content.redeemButtonText || 'Copy Code'}
            </button>

            {content.shopNowLink && (
              <a
                href={content.shopNowLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full px-10 py-4 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 transition-all duration-200 text-center font-light text-sm"
              >
                {content.shopNowText || 'Shop Now'}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

