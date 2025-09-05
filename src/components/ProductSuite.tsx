'use client';

import { useState } from 'react';

export default function ProductSuite() {
  const [activeFilter, setActiveFilter] = useState('lorem-ipsum');

  const filters = [
    { 
      id: 'lorem-ipsum', 
      label: 'Lorem ipsum',
      image: '/chart-visualization.jpg',
      title: 'Jorem ipsum dolor sit amet',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      features: [
        'Rorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Porem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit.'
      ]
    },
    { 
      id: 'corem-ipsum', 
      label: 'Corem ipsum dolor',
      image: '/product-2.jpg',
      title: 'Korem ipsum dolor sit amet',
      description: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      features: [
        'Sorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Torem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Uorem ipsum dolor sit amet, consectetur adipiscing elit.'
      ]
    },
    { 
      id: 'forem-ipsum', 
      label: 'Forem ipsum',
      image: '/product-3.jpg',
      title: 'Morem ipsum dolor sit amet',
      description: 'Adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      features: [
        'Vorem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Worem ipsum dolor sit amet, consectetur adipiscing elit.',
        'Xorem ipsum dolor sit amet, consectetur adipiscing elit.'
      ]
    },
  ];

  const currentProduct = filters.find(filter => filter.id === activeFilter) || filters[0];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Our Product Suite
          </h2>
          <div className="w-sm h-1 bg-teal rounded-full mx-auto mb-6 sm:mb-8"></div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight px-4">
            Jorem ipsum dolor sit{' '}
            <span className="text-teal">amet consectetur</span>
          </h3>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 sm:mb-12 max-w-3xl mx-auto px-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 sm:mb-16 px-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 sm:px-6 lg:px-8 py-3 sm:py-4 rounded-lg text-sm sm:text-base lg:text-lg font-medium cursor-pointer transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-gray-800 text-white'
                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Content Card */}
        <div className="bg-gray-50 rounded-2xl p-6 sm:p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left Column - Product Image */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                {/* Product Image */}
                <div className="bg-gray-800 rounded-lg overflow-hidden aspect-video">
                  <img
                    src={currentProduct.image}
                    alt={`${currentProduct.title} product visualization`}
                    className="w-full h-full object-cover transition-opacity duration-300"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                      const parent = target.parentElement;
                      if (parent) {
                        parent.innerHTML = `
                          <div class="flex items-center justify-center h-full">
                            <div class="text-center">
                              <div class="w-12 h-12 sm:w-16 sm:h-16 bg-teal rounded-lg mx-auto mb-3 sm:mb-4 flex items-center justify-center">
                                <svg class="w-6 h-6 sm:w-8 sm:h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                </svg>
                              </div>
                              <p class="text-gray-300 text-xs sm:text-sm">${currentProduct.title}</p>
                              <p class="text-gray-400 text-xs mt-1">Product Visualization</p>
                            </div>
                          </div>
                        `;
                      }
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Right Column - Content */}
            <div className="order-1 lg:order-2">
              <h4 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-4 sm:mb-6">
                {currentProduct.title}
              </h4>
              
              <p className="text-gray-600 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
                {currentProduct.description}
              </p>

              {/* Feature List */}
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {currentProduct.features.map((feature, index) => (
                  <div key={index} className="flex items-start">
                    <div className="w-6 sm:w-8 h-0.5 bg-gray-300 mt-2 sm:mt-3 mr-3 sm:mr-4 flex-shrink-0"></div>
                    <p className="text-gray-700 text-sm sm:text-base">{feature}</p>
                  </div>
                ))}
              </div>

              {/* Call to Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <button className="bg-teal hover:bg-teal-darker text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-medium transition-colors text-sm sm:text-base cursor-pointer">
                  Book A Discovery Call
                </button>
                <button className="flex items-center justify-center text-gray-700 hover:text-gray-900 font-medium group text-sm sm:text-base">
                  View Case Study
                  <svg className="ml-2 h-4 w-4 sm:h-5 sm:w-5 text-teal group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
