import { TemplateContent } from '../../types';

interface StorytellingTemplateProps {
  content: TemplateContent;
}

export default function StorytellingTemplate({ content }: StorytellingTemplateProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative w-full h-[75vh] min-h-[600px]">
        {content.heroImage && (
          <img
            src={content.heroImage}
            alt={content.productName}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
          <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pb-20">
            <h1 className="text-6xl md:text-8xl font-light text-white mb-4 tracking-tight leading-tight">
              {content.productName || 'Product Name'}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <h2 className="text-5xl font-light text-gray-900 mb-12 tracking-tight">Our Story</h2>
        <p className="text-2xl text-gray-600 leading-relaxed font-light whitespace-pre-line mb-16">
          {content.brandStory || 'Brand story goes here.'}
        </p>

        {content.quote && (
          <div className="my-16 p-12 bg-gray-50/50 rounded-3xl border-l-4 border-gray-900">
            <p className="text-3xl font-light italic text-gray-900 leading-relaxed">
              "{content.quote}"
            </p>
          </div>
        )}

        {content.narrativeSections && content.narrativeSections.length > 0 && (
          <div className="space-y-24 mt-24">
            {content.narrativeSections.map((section, index) => (
              <div
                key={index}
                className={`flex flex-col ${section.alignment === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 items-center`}
              >
                <div className="flex-1">
                  <img
                    src={section.image}
                    alt=""
                    className="w-full h-80 object-cover rounded-3xl"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-xl text-gray-600 leading-relaxed whitespace-pre-line font-light">
                    {section.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16">
          <p className="text-2xl text-gray-600 leading-relaxed font-light">
            {content.description || 'Product description goes here.'}
          </p>
        </div>

        {content.ctaLink && (
          <div className="mt-12">
            <a
              href={content.ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-gray-900 text-white rounded-2xl font-medium text-sm tracking-wide hover:bg-gray-800 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              {content.ctaText || 'Learn More'}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

