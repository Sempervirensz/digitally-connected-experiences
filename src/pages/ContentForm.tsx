import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { auth } from '../utils/auth';
import { supabaseData } from '../lib/supabaseData';
import { supabase } from '../lib/supabaseClient';
import { 
  ExperienceFormData, 
  getFieldsForExperienceType, 
  TEMPLATE_TO_EXPERIENCE_TYPE 
} from '../lib/experienceSchema';

export default function ContentForm() {
  const [searchParams] = useSearchParams();
  const templateId = searchParams.get('template') || 'basic';
  const navigate = useNavigate();
  const user = auth.getCurrentUser();

  const experienceType = TEMPLATE_TO_EXPERIENCE_TYPE[templateId] || 'product';
  const fields = getFieldsForExperienceType(experienceType);

  // Initialize form data with all possible fields
  const [formData, setFormData] = useState<ExperienceFormData>(() => {
    const initial: ExperienceFormData = {
      experience_type: experienceType,
    };
    // Initialize all fields as empty strings
    fields.forEach(field => {
      if (field.key !== 'experience_type') {
        (initial as any)[field.key] = '';
      }
    });
    return initial;
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    setError(null);

    try {
      // Get or create a winery for this user
      const wineryId = await supabaseData.getOrCreateWinery(user.id);

      // Prepare the data exactly as it should be in the database
      const experienceData: any = {
        winery_id: wineryId || null,
        experience_type: formData.experience_type,
      };

      // Add all form fields that have values
      fields.forEach(field => {
        if (field.key !== 'experience_type' && formData[field.key]) {
          experienceData[field.key] = formData[field.key] || null;
        }
      });

      // Insert into Supabase - data matches schema exactly
      const { data, error: insertError } = await supabase
        .from('experiences')
        .insert(experienceData)
        .select()
        .single();

      if (insertError) {
        throw insertError;
      }

      // Navigate to preview (we'll need to update preview to work with the new structure)
      navigate(`/preview?id=${data.id}`);
    } catch (err: any) {
      console.error('Error saving experience:', err);
      setError(err.message || 'Failed to save. Please try again.');
      setLoading(false);
    }
  };

  const updateField = (key: keyof ExperienceFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const renderField = (field: typeof fields[0]) => {
    const value = formData[field.key] || '';
    const baseInputClass = "w-full px-4 py-3.5 bg-gray-50/50 border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-0 focus:border-gray-400 focus:bg-white transition-all duration-200 text-sm font-light";

    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            value={value}
            onChange={(e) => updateField(field.key, e.target.value)}
            required={field.required}
            rows={field.rows || 5}
            className={baseInputClass + " resize-none"}
            placeholder={field.placeholder}
          />
        );
      case 'date':
        return (
          <input
            type="date"
            value={value}
            onChange={(e) => updateField(field.key, e.target.value)}
            required={field.required}
            className={baseInputClass}
          />
        );
      case 'url':
        return (
          <input
            type="url"
            value={value}
            onChange={(e) => updateField(field.key, e.target.value)}
            required={field.required}
            className={baseInputClass}
            placeholder={field.placeholder}
          />
        );
      default:
        return (
          <input
            type="text"
            value={value}
            onChange={(e) => updateField(field.key, e.target.value)}
            required={field.required}
            className={baseInputClass}
            placeholder={field.placeholder}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-3xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-light text-gray-900 mb-3 tracking-tight">
            Create Your Experience
          </h1>
          <p className="text-lg text-gray-500 font-light">
            {templateId.charAt(0).toUpperCase() + templateId.slice(1)} • {experienceType}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100/50 p-10 sm:p-12 lg:p-16">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="p-4 bg-red-50/50 border border-red-100 text-red-600 rounded-2xl text-sm backdrop-blur-sm">
                {error}
              </div>
            )}

            {/* Dynamically render fields based on schema */}
            <div className="space-y-8">
              {fields.map((field, index) => (
                <div 
                  key={field.key}
                  className="animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
                    {field.label}
                    {field.required && <span className="text-gray-400 ml-1">*</span>}
                  </label>
                  <div className="mt-1">
                    {renderField(field)}
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-8 mt-12 border-t border-gray-100">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gray-900 text-white px-8 py-4 rounded-2xl font-medium text-sm tracking-wide hover:bg-gray-800 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Saving...
                  </span>
                ) : (
                  'Save & Preview'
                )}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-8 py-4 border border-gray-200 rounded-2xl font-medium text-sm text-gray-700 hover:bg-gray-50 transition-all duration-200 hover:border-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
