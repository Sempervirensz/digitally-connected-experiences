import { useNavigate } from 'react-router-dom';
import { auth } from '../utils/auth';
import { Template, PlanTier } from '../types';

const TEMPLATES: Template[] = [
  {
    id: 'basic',
    name: 'basic',
    displayName: 'Basic',
    description: 'Simple hero image, title, description, and CTA',
    tierRequired: 'free',
  },
  {
    id: 'storytelling',
    name: 'storytelling',
    displayName: 'Storytelling',
    description: 'Brand story with narrative sections and alternating layouts',
    tierRequired: 'silver',
  },
  {
    id: 'coupon',
    name: 'coupon',
    displayName: 'Coupon',
    description: 'Promo codes, redemption buttons, and expiration dates',
    tierRequired: 'silver',
  },
  {
    id: 'wineclub',
    name: 'wineclub',
    displayName: 'Wine Club',
    description: 'Tasting notes, vineyard stories, and food pairings',
    tierRequired: 'silver',
  },
];

const TIER_ORDER: Record<PlanTier, number> = {
  free: 0,
  silver: 1,
  gold: 2,
};

export default function TemplateSelection() {
  const navigate = useNavigate();
  const user = auth.getCurrentUser();
  const userTier = user?.plan || 'free';

  const canUseTemplate = (template: Template) => {
    return TIER_ORDER[userTier] >= TIER_ORDER[template.tierRequired];
  };

  const handleSelect = (template: Template) => {
    if (!canUseTemplate(template)) {
      navigate('/plans?upgrade=true');
      return;
    }
    navigate(`/content?template=${template.id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-light text-gray-900 mb-3 tracking-tight">Choose a Template</h1>
        <p className="text-lg text-gray-500 font-light">Select a template for your digital experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {TEMPLATES.map((template) => {
          const canUse = canUseTemplate(template);
          const isLocked = !canUse;

          return (
            <div
              key={template.id}
              className={`bg-white rounded-3xl shadow-sm border p-10 cursor-pointer transition-all duration-200 ${
                isLocked 
                  ? 'opacity-50 border-gray-100/50' 
                  : 'border-gray-100/50 hover:border-gray-200 hover:shadow-md'
              }`}
              onClick={() => handleSelect(template)}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-light text-gray-900">{template.displayName}</h2>
                {isLocked && (
                  <span className="text-xs bg-yellow-50 text-yellow-700 px-3 py-1.5 rounded-full font-medium uppercase tracking-wider">
                    {template.tierRequired === 'silver' ? 'Silver+' : 'Gold'}
                  </span>
                )}
              </div>
              <p className="text-gray-500 mb-8 font-light leading-relaxed">{template.description}</p>
              <button
                className={`w-full py-4 px-6 rounded-2xl font-medium text-sm tracking-wide transition-all duration-200 ${
                  isLocked
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                    : 'bg-gray-900 text-white hover:bg-gray-800 shadow-sm hover:shadow-md'
                }`}
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelect(template);
                }}
              >
                {isLocked ? 'Upgrade to Unlock' : 'Select Template'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

