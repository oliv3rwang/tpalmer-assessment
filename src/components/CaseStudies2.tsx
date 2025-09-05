'use client';

import { useState, useRef } from 'react';

export default function CaseStudies2() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const caseStudies = [
    {
      id: 1,
      title: "Porem ipsum",
      subtitle: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      hasCaseStudy: false
    },
    {
      id: 2,
      title: "Korem ipsum",
      subtitle: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      hasCaseStudy: true
    },
    {
      id: 3,
      title: "Worem ipsum",
      subtitle: "Vorem ipsum dolor sit amet, consectetur adipiscing elit.",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      hasCaseStudy: false
    }
  ];

  const scrollToNext = () => {
    const container = scrollContainerRef.current;
    if (container) {
      const cardWidth = container.offsetWidth / 3;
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
      const cardWidth = container.offsetWidth / 3;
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
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Horem ipsum dolor sit amet,{' '}
            <span className="text-teal">consectetur adipiscing elit.</span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows */}
          <button
            onClick={scrollToPrev}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 sm:-translate-x-6 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-teal hover:bg-teal-dark disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={scrollToNext}
            disabled={currentIndex >= caseStudies.length - 1}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 sm:translate-x-6 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-teal hover:bg-teal-dark disabled:opacity-50 disabled:cursor-not-allowed rounded-full flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Cards Container */}
          <div 
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {caseStudies.map((study, index) => (
              <div
                key={study.id}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className="bg-white border border-gray-200 rounded-lg p-6 sm:p-8 h-full flex flex-col">
                  {/* Logo */}
                  <div className="mb-4 sm:mb-6">
                    <span className="text-green-500 font-bold text-sm sm:text-base">
                      LOGO
                    </span>
                  </div>

                  {/* Title and Subtitle */}
                  <div className="mb-4 sm:mb-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                      {study.title}
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-base">
                      {study.subtitle}
                    </p>
                  </div>

                  {/* Description */}
                  <div className="flex-1 mb-6">
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {study.description}
                    </p>
                  </div>

                  {/* Case Study Link (only for middle card) */}
                  {study.hasCaseStudy && (
                    <div className="mt-auto">
                      <button className="flex items-center text-green-500 hover:text-green-600 font-medium group transition-colors">
                        Case Study
                        <svg className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
