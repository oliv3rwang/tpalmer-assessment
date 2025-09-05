export default function Features() {
  return (
    <section className="py-20 relative overflow-hidden" style={{backgroundImage: 'url(/us-map-background.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
      {/* US Map Background Overlay */}
      <div className="absolute inset-0 bg-white opacity-30"></div>
      

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Rorem ipsum dolor
          </h2>
          <div className="w-16 h-0.5 bg-gray-400 mx-auto"></div>
        </div>

        {/* Feature Blocks */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {/* Left Feature Block */}
          <div className="text-center">
            <div className="mb-4 sm:mb-6">
              {/* Moving Icon */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto flex items-center justify-center">
                <img 
                  src="/moving.png" 
                  alt="Moving Icon" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Vorem ipsum dolor
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Yorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          {/* Middle Feature Block */}
          <div className="text-center">
            <div className="mb-4 sm:mb-6">
              {/* Bookmark Flag Icon */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto flex items-center justify-center">
                <img 
                  src="/bookmark_flag.png" 
                  alt="Bookmark Flag Icon" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Jorem ipsum dolor sit
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Korem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          {/* Right Feature Block */}
          <div className="text-center">
            <div className="mb-4 sm:mb-6">
              {/* Automation Icon */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto flex items-center justify-center">
                <img 
                  src="/automation.png" 
                  alt="Automation Icon" 
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Gorem ipsum
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
              Forem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
