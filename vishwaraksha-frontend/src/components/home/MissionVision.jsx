import React from 'react';

const MissionVision = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Our Story */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-8 shadow-lg">
          <div className="text-4xl mb-4">📖</div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Story</h3>
          <p className="text-gray-700 leading-relaxed">
            My grandfather <strong>Satyanarayan Shetty</strong> began manufacturing and selling Shikakai powder in 1976 
            in Siddanahalli, Karnataka. We started our online business in <strong>January 2023</strong> and now deliver 
            our products across India. So far, we have fulfilled over <strong>100,000 orders</strong>.
          </p>
        </div>

        {/* Our Mission */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-8 shadow-lg">
          <div className="text-4xl mb-4">🌱</div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Mission</h3>
          <p className="text-gray-700 leading-relaxed">
            To connect people to nature and soil by providing natural products that nourish health naturally.
          </p>
        </div>

        {/* Our Vision */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8 shadow-lg">
          <div className="text-4xl mb-4">👁️</div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Vision</h3>
          <p className="text-gray-700 leading-relaxed">
            To become the most trusted brand, we always focus on providing semi-processed products that are directly 
            connected to farmers' production. We allocate a portion of our profits to supply free seeds and plants 
            to farmers, helping to increase their income. This approach promotes better health for people and fosters 
            an environmentally friendly economy in India.
          </p>
        </div>

      </div>
    </div>
  );
};

export default MissionVision;
