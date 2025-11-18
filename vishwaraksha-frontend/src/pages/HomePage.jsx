import React, { useRef, useState, useEffect } from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedProducts from '../components/home/FeaturedProducts';
import MissionVision from '../components/home/MissionVision';
import QualityAssurance from '../components/home/QualityAssurance';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage = () => {
  const ingredients = [
    { name: 'Shikakai', src: '/images/products/shikakai.webp' },
    { name: 'Reetha', src: '/images/products/Reetha.jpeg' },
    { name: 'Methi', src: '/images/products/methi.webp' },
    { name: 'Hibiscus', src: '/images/products/hibiscus.jpeg' },
    { name: 'Rose', src: '/images/products/rose.jpeg' },
    { name: 'Arappu', src: '/images/products/Arrappu.jpeg' },
  ];

  const manufacturingVideos = [
    '../../public/images/products/new video2.mov',
    '../../public/images/products/shikakaivideo.MP4',
    '../../public/images/products/front vedio of manufactureing.MP4',
  ];

  const processVideos = [
    '../../public/images/products/front vedio of manufactureing.MP4',
    '../../public/images/products/shikakaivideo.MP4',
    '../../public/images/products/new video3.mp4',
  ];

  const [currentProcessVideo, setCurrentProcessVideo] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProcessVideo((prev) => (prev + 1) % processVideos.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const prevVideo = () => {
    setCurrentProcessVideo(
      (prev) => (prev - 1 + processVideos.length) % processVideos.length
    );
  };

  const nextVideo = () => {
    setCurrentProcessVideo((prev) => (prev + 1) % processVideos.length);
  };

  const scrollRef = useRef(null);
  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <HeroSection />

      {/* Manufacturing Unit Section with sliding videos */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold mb-6">Our Manufacturing Excellence</h2>
        <div className="relative">
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow z-10"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow z-10"
          >
            <ChevronRight size={24} />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto space-x-4 scrollbar-hide"
          >
            {manufacturingVideos.map((video, idx) => (
              <div
                key={idx}
                className="min-w-[400px] h-96 flex-shrink-0 rounded-lg overflow-hidden shadow-lg"
              >
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src={video} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            ))}
          </div>
        </div>
      </div>

      <FeaturedProducts />

      {/* Ingredients & Process */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Herbal Ingredients */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <span className="text-3xl mr-3">🌿</span>
              <h3 className="text-2xl font-bold text-gray-800">Herbal Ingredients</h3>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {ingredients.map((ingredient, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center bg-gray-100 rounded-lg overflow-hidden"
                >
                  <img
                    src={ingredient.src}
                    alt={ingredient.name}
                    className="w-full h-40 object-cover"
                    onError={(e) => { e.target.src = 'https://via.placeholder.com/150'; }}
                  />
                  <span className="text-sm font-medium text-gray-700 py-2 text-center">
                    {ingredient.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Manufacturing Process - Single Video Carousel */}
          <div className="bg-white rounded-lg shadow-lg p-6 relative">
            <h3 className="text-2xl font-bold mb-4">Our Process</h3>

            <div className="relative aspect-video rounded-lg overflow-hidden">
              {processVideos.map((video, idx) => (
                <video
                  key={idx}
                  src={video}
                  className={`w-full h-full object-cover absolute top-0 left-0 transition-opacity duration-500 ${
                    idx === currentProcessVideo ? 'opacity-100 z-20' : 'opacity-0 z-10'
                  }`}
                  autoPlay
                  muted
                  loop
                  playsInline
                />
              ))}

              {/* Manual navigation buttons */}
              <button
                onClick={prevVideo}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow z-30"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={nextVideo}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow z-30"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <QualityAssurance />
      <MissionVision />
    </>
  );
};

export default HomePage;
