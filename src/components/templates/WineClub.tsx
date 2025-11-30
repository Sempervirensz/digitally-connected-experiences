import { TemplateContent } from '../../types';

interface WineClubTemplateProps {
  content: TemplateContent;
}

export default function WineClubTemplate({ content }: WineClubTemplateProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50/30 to-white">
      <div className="relative w-full h-[70vh] min-h-[500px]">
        {content.heroImage && (
          <img
            src={content.heroImage}
            alt={content.productName}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="text-6xl md:text-8xl font-light mb-4 tracking-tight leading-tight">
              {content.productName || 'Wine Name'}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <p className="text-2xl text-gray-600 leading-relaxed font-light mb-16">
          {content.description || 'Wine description goes here.'}
        </p>

        {content.tastingNotes && (
          <div className="mb-16">
            <h2 className="text-5xl font-light text-gray-900 mb-8 tracking-tight">Tasting Notes</h2>
            <p className="text-xl text-gray-600 leading-relaxed whitespace-pre-line font-light">
              {content.tastingNotes}
            </p>
          </div>
        )}

        {content.vineyardStory && (
          <div className="mb-16">
            <h2 className="text-5xl font-light text-gray-900 mb-8 tracking-tight">Vineyard Story</h2>
            <p className="text-xl text-gray-600 leading-relaxed whitespace-pre-line font-light">
              {content.vineyardStory}
            </p>
          </div>
        )}

        {content.foodPairings && content.foodPairings.length > 0 && (
          <div className="mb-16">
            <h2 className="text-5xl font-light text-gray-900 mb-8 tracking-tight">Food Pairings</h2>
            <div className="flex flex-wrap gap-3">
              {content.foodPairings.map((pairing, index) => (
                <span
                  key={index}
                  className="px-6 py-3 bg-white border border-gray-200 rounded-full text-gray-700 font-light text-sm hover:border-gray-300 transition-all duration-200"
                >
                  {pairing}
                </span>
              ))}
            </div>
          </div>
        )}

        {content.subscriptionCtaLink && (
          <div className="mt-16 text-center">
            <a
              href={content.subscriptionCtaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-gray-900 text-white rounded-2xl font-medium text-sm tracking-wide hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              {content.subscriptionCtaText || 'Join Wine Club'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

