'use client';

import { useState, useRef } from 'react';

export default function CaseStudies() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const caseStudies = [
    {
      id: 1,
      title: "Corem ipsum dolor",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "Jorem ipsum dolor",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "Yorem ipsum dolor",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "Morem ipsum dolor",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "Porem ipsum dolor",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
      image: "/api/placeholder/400/250"
    }
  ];

  const scrollToNext = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = container.offsetWidth / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
      const newIndex = Math.min(currentIndex + 1, caseStudies.length - 1);
      setCurrentIndex(newIndex);
      container.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  const scrollToPrev = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = container.offsetWidth / (window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1);
      const newIndex = Math.max(currentIndex - 1, 0);
      setCurrentIndex(newIndex);
      container.scrollTo({
        left: newIndex * cardWidth,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <h3 className="text-lg md:text-xl text-gray-700 mb-2">
            Sorem ipsum
          </h3>
          <div className="w-16 h-0.5 bg-teal mx-auto mb-4"></div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Dorem ipsum dolor sit
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Cards Container */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {caseStudies.map((study, index) => (
              <div
                key={study.id}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 xl:w-1/4"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden">
                  {/* Image with Overlay */}
                  <div className="relative h-48 sm:h-56 lg:h-64">
                    {/* City skyline image */}
                    <img
                      src="/city.png"
                      alt="City skyline"
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Green Growth Overlay */}
                    <div className="absolute top-4 right-4">
                      <div className="w-12 h-12 bg-green-400 rounded-lg flex items-center justify-center">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {study.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                      {study.description}
                    </p>
                    <button className="flex items-center text-gray-900 hover:text-teal font-medium group transition-colors">
                      Read Case Study
                      <svg className="ml-2 h-4 w-4 text-teal group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-end mt-6 space-x-2">
            <button
              onClick={scrollToPrev}
              disabled={currentIndex === 0}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollToNext}
              disabled={currentIndex >= caseStudies.length - 3}
              className="w-10 h-10 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-colors"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
