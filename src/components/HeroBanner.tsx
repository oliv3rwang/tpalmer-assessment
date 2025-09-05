import Link from 'next/link';

export default function HeroBanner() {
  return (
    <section 
      className="py-20 lg:py-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(90deg, #C3FF00 0%, var(--teal-primary) 100%)'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
            <span className="text-gray-900">Sorem ipsum</span>
            <br />
            <span className="text-white">dolor sit</span>
          </h1>

          {/* Separator Line */}
          <div className="w-16 h-1 bg-green-400 mx-auto mb-8"></div>

          {/* Subtitle */}
          <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-900 mb-8">
            Rorem ipsum dolor sit amet consectetur
          </h2>

          {/* Description */}
          <p className="text-base sm:text-lg text-gray-900 mb-12 max-w-4xl mx-auto leading-relaxed">
            Horem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Curabitur tempus urna at turpis condimentum lobortis.
          </p>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg text-lg font-medium transition-colors w-full sm:w-auto cursor-pointer">
              Book A Discovery Call
            </button>
            <Link
              href="#"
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

