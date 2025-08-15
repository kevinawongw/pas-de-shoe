import React from 'react';

const ShoeComparison = ({ shoes }) => {
  return (
    <div>
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">Compare Pointe Shoes</h3>
        <p className="text-gray-600">Side-by-side comparison of different models to help you choose</p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {shoes.map((shoe) => (
            <div key={shoe.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
              <div className="text-center mb-6">
                <img 
                  src={shoe.image} 
                  alt={shoe.name} 
                  className="w-32 h-32 object-cover rounded-full mx-auto mb-4" 
                />
                <h4 className="text-xl font-bold text-gray-900">{shoe.name}</h4>
                <p className="text-gray-600">{shoe.brand}</p>
              </div>

              <div className="space-y-3">
                {Object.entries(shoe.specs).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <span className="text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="font-semibold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <button className="bg-gradient-to-r from-rose-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-200 mr-4">
            Compare Different Shoes
          </button>
          <button className="bg-white text-gray-800 px-8 py-3 rounded-full font-semibold border border-gray-200 hover:bg-gray-50 transition-all duration-200">
            Add Third Shoe
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoeComparison;