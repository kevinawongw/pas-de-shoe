import React, { useState } from 'react';
import { Calculator, Ruler } from 'lucide-react';

const SizeCalculator = () => {
  const [formData, setFormData] = useState({
    streetSize: '',
    footWidth: '',
    archHeight: '',
    toeLength: '',
    experienceLevel: '',
    brandPreference: ''
  });
  
  const [showResult, setShowResult] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateSize = () => {
    // Simple calculation logic - in real app this would be more sophisticated
    if (formData.streetSize && formData.footWidth && formData.archHeight) {
      setShowResult(true);
    }
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Pointe Shoe Size Calculator</h3>
        <p className="text-gray-600">Get precise sizing recommendations based on your measurements</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Street Shoe Size</label>
              <select 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-300 focus:border-rose-300 outline-none"
                value={formData.streetSize}
                onChange={(e) => handleInputChange('streetSize', e.target.value)}
              >
                <option value="">Select size...</option>
                <option value="5">US 5</option>
                <option value="5.5">US 5.5</option>
                <option value="6">US 6</option>
                <option value="6.5">US 6.5</option>
                <option value="7">US 7</option>
                <option value="7.5">US 7.5</option>
                <option value="8">US 8</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Foot Width</label>
              <select 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-300 focus:border-rose-300 outline-none"
                value={formData.footWidth}
                onChange={(e) => handleInputChange('footWidth', e.target.value)}
              >
                <option value="">Select width...</option>
                <option value="narrow">Narrow (AA/A)</option>
                <option value="medium">Medium (B)</option>
                <option value="wide">Wide (C/D)</option>
                <option value="extra-wide">Extra Wide (E+)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Arch Height</label>
              <select 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-300 focus:border-rose-300 outline-none"
                value={formData.archHeight}
                onChange={(e) => handleInputChange('archHeight', e.target.value)}
              >
                <option value="">Select arch...</option>
                <option value="low">Low Arch</option>
                <option value="medium">Medium Arch</option>
                <option value="high">High Arch</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Toe Length</label>
              <select 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-300 focus:border-rose-300 outline-none"
                value={formData.toeLength}
                onChange={(e) => handleInputChange('toeLength', e.target.value)}
              >
                <option value="">Select toe type...</option>
                <option value="egyptian">Egyptian (Big toe longest)</option>
                <option value="square">Square (Equal length)</option>
                <option value="mortons">Morton's (Second toe longest)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
              <select 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-300 focus:border-rose-300 outline-none"
                value={formData.experienceLevel}
                onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
              >
                <option value="">Select level...</option>
                <option value="beginner">Beginner (0-1 years)</option>
                <option value="intermediate">Intermediate (2-4 years)</option>
                <option value="advanced">Advanced (5+ years)</option>
                <option value="professional">Professional</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand Preference</label>
              <select 
                className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-rose-300 focus:border-rose-300 outline-none"
                value={formData.brandPreference}
                onChange={(e) => handleInputChange('brandPreference', e.target.value)}
              >
                <option value="">Any brand</option>
                <option value="bloch">Bloch</option>
                <option value="capezio">Capezio</option>
                <option value="gaynor-minden">Gaynor Minden</option>
                <option value="russian-pointe">Russian Pointe</option>
                <option value="freed">Freed</option>
              </select>
            </div>
          </div>
        </div>

        <button 
          onClick={calculateSize}
          className="w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white py-4 rounded-full font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Calculator className="w-5 h-5" />
          Calculate My Size
        </button>

        {/* Result */}
        {showResult && (
          <div className="mt-8 p-6 bg-green-50 border border-green-200 rounded-2xl animate-fade-in">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <Ruler className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-green-900">Size Recommendation</h4>
                <p className="text-green-700">Based on your measurements</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg">
                <div className="text-sm text-gray-500">Recommended Size</div>
                <div className="text-2xl font-bold text-gray-900">5.5 B</div>
              </div>
              <div className="bg-white p-4 rounded-lg">
                <div className="text-sm text-gray-500">Alternative Size</div>
                <div className="text-2xl font-bold text-gray-900">6 A</div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg">
              <h5 className="font-semibold text-gray-900 mb-2">Sizing Notes:</h5>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Try both sizes to find your perfect fit</li>
                <li>• Consider your brand preference for final sizing</li>
                <li>• Professional fitting recommended for first-time buyers</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SizeCalculator;