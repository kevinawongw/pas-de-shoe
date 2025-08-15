import React from 'react';

const RecommendationCard = ({ shoe }) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative">
        <img src={shoe.image} alt={shoe.name} className="w-full h-48 object-cover" />
        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
          {shoe.matchScore}% Match
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-900 mb-1">{shoe.name}</h3>
        <p className="text-gray-600 mb-4">{shoe.brand}</p>
        
        <div className="mb-4">
          <h4 className="font-semibold text-gray-900 mb-2">Why this fits you:</h4>
          <ul className="space-y-1">
            {shoe.reasons.map((reason, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-center">
                <div className="w-2 h-2 bg-rose-400 rounded-full mr-2"></div>
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <div className="text-center p-2 bg-rose-50 rounded-lg">
            <div className="text-xs text-gray-500">Width</div>
            <div className="font-semibold text-gray-900">{shoe.specs.width}</div>
          </div>
          <div className="text-center p-2 bg-rose-50 rounded-lg">
            <div className="text-xs text-gray-500">Shank</div>
            <div className="font-semibold text-gray-900">{shoe.specs.shank}</div>
          </div>
          <div className="text-center p-2 bg-rose-50 rounded-lg">
            <div className="text-xs text-gray-500">Vamp</div>
            <div className="font-semibold text-gray-900">{shoe.specs.vamp}</div>
          </div>
        </div>
        
        <button className="w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-200">
          View Details
        </button>
      </div>
    </div>
  );
};

export default RecommendationCard;