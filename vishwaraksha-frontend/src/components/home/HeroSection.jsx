import React from 'react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#7BB13F] text-white py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6 flex justify-center">
          <img
            src="../../../public/images/products/Logo1.png"
            alt="Vishwaraksha Logo"
            height="200"
            width="200"
            className="rounded-full"
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">VISHWARAKSHA</h1>
        <p className="text-xl md:text-2xl mb-6">~ NATURALLY NOURISHING YOUR HEALTH ~</p>
        <p className="text-lg mb-8 max-w-2xl mx-auto">
          Experience the power of nature with our 100% pure, natural & chemical-free herbal products.
        </p>
        <button
          onClick={() => navigate('/products')}
          className="bg-white text-[#7BB13F] px-8 py-3 rounded-full font-semibold text-lg hover:bg-gray-100 transition shadow-lg"
        >
          Shop Natural Products
        </button>
      </div>
    </div>
  );
};

export default HeroSection;
