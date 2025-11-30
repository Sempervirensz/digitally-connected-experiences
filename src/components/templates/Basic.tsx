import { TemplateContent } from '../../types';

interface BasicTemplateProps {
  content: TemplateContent;
}

export default function BasicTemplate({ content }: BasicTemplateProps) {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative w-full h-[70vh] min-h-[500px]">
        {content.heroImage && (
          <img
            src={content.heroImage}
            alt={content.productName}
            className="w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
          <div className="w-full max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 pb-16">
            <h1 className="text-6xl md:text-8xl font-light text-white mb-4 tracking-tight leading-tight">
              {content.productName || 'Product Name'}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <p className="text-2xl text-gray-600 leading-relaxed font-light mb-12">
          {content.description || 'Product description goes here.'}
        </p>

        {content.ctaLink && (
          <div>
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

