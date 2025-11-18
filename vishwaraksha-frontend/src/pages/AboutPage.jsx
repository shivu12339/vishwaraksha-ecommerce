import React from 'react';
import PageLayout from '../components/layout/PageLayout';

const AboutPage = () => {
  return (
    <PageLayout title="About VISHWARAKSHA" subtitle="Naturally Nourishing Your Health Since 2023">
      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-3xl font-bold mb-4 text-green-700">Our Story</h2>
        <p className="text-gray-700 mb-4 leading-relaxed">
          VISHWARAKSHA was born from a deep commitment to bringing the ancient wisdom of Ayurveda to modern hair care. We believe that nature provides the best solutions for healthy, beautiful hair, and our products are crafted with this philosophy at heart.
        </p>
        <p className="text-gray-700 leading-relaxed">
          Our journey began with the simple belief that chemical-free, natural products should be accessible to everyone. Using traditional recipes passed down through generations, we create herbal formulations that nourish your hair from root to tip.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-8">
          <div className="text-4xl mb-4">🌱</div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Mission</h3>
          <p className="text-gray-700">
            To provide 100% natural, chemical-free hair care solutions that promote healthy hair growth while preserving traditional Ayurvedic wisdom for future generations.
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-8">
          <div className="text-4xl mb-4">👁️</div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">Our Vision</h3>
          <p className="text-gray-700">
            To become the most trusted brand for natural hair care products, helping people embrace their natural beauty through the power of herbs and traditional remedies.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Why Choose Natural?</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Chemical-Free Formula',
              description: 'No harsh chemicals, sulfates, or artificial additives',
            },
            {
              title: 'Traditional Wisdom',
              description: 'Based on time-tested Ayurvedic formulations',
            },
            {
              title: 'Sustainable Practices',
              description: 'Eco-friendly production and packaging',
            },
            {
              title: 'Safe for All',
              description: 'Suitable for all hair types and ages',
            },
          ].map((item, idx) => (
            <div key={idx} className="flex items-start space-x-3">
              <span className="text-green-600 text-2xl">✓</span>
              <div>
                <h4 className="font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-100 rounded-lg p-8">
        <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">Quality Assurance</h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto">
          Every VISHWARAKSHA product undergoes rigorous quality testing to ensure purity, effectiveness, and safety. We source our herbs from trusted suppliers and maintain the highest standards in manufacturing.
        </p>
      </div>
    </PageLayout>
  );
};

export default AboutPage;