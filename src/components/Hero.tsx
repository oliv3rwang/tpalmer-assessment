import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-white py-20 lg:py-32">
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1/4 z-20 hidden lg:block">
        <img 
          src="/left.png" 
          alt="Chart Visualization Left" 
          className="object-cover"
        />
      </div>
      
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/4 z-20 hidden lg:block">
        <img 
          src="/right.png" 
          alt="Chart Visualization Right" 
          className="object-cover"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-4xl sm:text-7xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Horem ipsum dolor sit{' '}
            <span className="text-teal">amet consectetur.</span>
          </h1>
          <div className="w-sm h-1 bg-teal rounded-full mx-auto mb-6 sm:mb-8"></div>

          {/* Subtitle */}
          <h2 className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-6 sm:mb-8 font-medium px-4">
            Sorem ipsum dolor sit amet, consectetur adipiscing elit.
          </h2>

          {/* Description */}
          <p className="text-xs sm:text-base text-gray-600 mb-8 sm:mb-12 max-w-6xl mx-auto leading-relaxed px-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
            <button className="bg-teal hover:bg-teal-dark text-white px-6 sm:px-8 py-3 sm:py-4 rounded-md text-base sm:text-lg font-medium transition-colors w-full sm:w-auto cursor-pointer">
              Book A Discovery Call
            </button>
            
            <Link

              href="/blog"
              className="flex items-center text-gray-900 hover:text-gray-700 font-medium group transition-colors"
            >
              Try for free
              <svg className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
