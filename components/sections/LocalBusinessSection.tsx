import React from 'react';
import { ArrowRight } from 'lucide-react';

const LocalBusinessSection: React.FC = () => {
  const businessCategories = [
    {
      title: 'Restaurants',
      image: '/api/placeholder/320/200',
      alt: 'Restaurant kitchen with plated dishes'
    },
    {
      title: 'Ecommerce',
      image: '/api/placeholder/320/200',
      alt: 'Ecommerce workspace with laptop and packages'
    },
    {
      title: 'Rental',
      image: '/api/placeholder/320/200',
      alt: 'White SUV on desert landscape'
    },
    {
      title: 'Home-Based Food Business',
      image: '/api/placeholder/320/200',
      alt: 'Home cooking preparation with ingredients'
    },
    {
      title: 'Grocer & Butcher',
      image: '/api/placeholder/320/200',
      alt: 'Fresh vegetables and produce display'
    }
  ];

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Built for Local Business
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
            From restaurants and retail to rentals, we help local businesses grow online.
          </p>
        </div>

        {/* Business Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* First Row */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
              <img
                src={businessCategories[0].image}
                alt={businessCategories[0].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">
                  {businessCategories[0].title}
                </h3>
              </div>
            </div>
          </div>

          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
              <img
                src={businessCategories[1].image}
                alt={businessCategories[1].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">
                  {businessCategories[1].title}
                </h3>
              </div>
            </div>
          </div>

          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
              <img
                src={businessCategories[2].image}
                alt={businessCategories[2].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">
                  {businessCategories[2].title}
                </h3>
              </div>
            </div>
          </div>

          {/* Second Row */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
              <img
                src={businessCategories[3].image}
                alt={businessCategories[3].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white text-center px-4">
                  {businessCategories[3].title}
                </h3>
              </div>
            </div>
          </div>

          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
              <img
                src={businessCategories[4].image}
                alt={businessCategories[4].alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                <h3 className="text-2xl font-bold text-white">
                  {businessCategories[4].title}
                </h3>
              </div>
            </div>
          </div>

          {/* And More Card */}
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 flex flex-col items-center justify-center hover:from-gray-200 hover:to-gray-300 transition-all duration-300">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                And more...
              </h3>
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300">
                <ArrowRight className="w-6 h-6 text-gray-700" />
              </div>
            </div>
          </div>
        </div>

  
      </div>
    </section>
  );
};

export default LocalBusinessSection;