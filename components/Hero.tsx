import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-gray-900 via-gray-900 to-orange-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Fitness training background"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-transparent"></div>
      </div>

      {/* Animated Orange Accent Lines */}
      <div className="absolute top-20 left-0 w-32 h-1 bg-gradient-to-r from-orange-600 to-transparent"></div>
      <div className="absolute bottom-32 right-0 w-48 h-1 bg-gradient-to-l from-orange-500 to-transparent"></div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center space-x-2 bg-orange-600/20 border border-orange-600/50 rounded-full px-4 py-2 backdrop-blur-sm">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="text-orange-400 text-sm font-semibold tracking-wide">
                TRANSFORM YOUR BODY
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">
                Unleash Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600 mt-2">
                  Inner Strength
                </span>
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed max-w-xl">
                Elite training programs designed to push your limits and achieve results you never thought possible. Join thousands who've transformed their lives.
              </p>
            </div>

            {/* Stats Bar */}
            <div className="flex flex-wrap gap-8 py-6 border-t border-b border-gray-700">
              <div>
                <div className="text-3xl font-bold text-orange-500">5000+</div>
                <div className="text-sm text-gray-400 mt-1">Active Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">50+</div>
                <div className="text-sm text-gray-400 mt-1">Expert Trainers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-500">98%</div>
                <div className="text-sm text-gray-400 mt-1">Success Rate</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="group bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-orange-600/50 hover:scale-105 text-center"
              >
                Start Your Journey
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
              </a>
              <a
                href="#services"
                className="group bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg font-bold text-lg border-2 border-gray-700 hover:border-orange-600 transition-all duration-300 text-center"
              >
                Explore Programs
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex -space-x-3">
                <Image
                  src="https://i.pravatar.cc/150?img=1"
                  alt="Member"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-gray-900"
                />
                <Image
                  src="https://i.pravatar.cc/150?img=2"
                  alt="Member"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-gray-900"
                />
                <Image
                  src="https://i.pravatar.cc/150?img=3"
                  alt="Member"
                  width={40}
                  height={40}
                  className="rounded-full border-2 border-gray-900"
                />
                <div className="w-10 h-10 rounded-full border-2 border-gray-900 bg-orange-600 flex items-center justify-center text-white text-xs font-bold">
                  +2K
                </div>
              </div>
              <div className="text-sm text-gray-400">
                Join our growing community
              </div>
            </div>
          </div>

          {/* Right Content - Feature Cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-orange-600/50 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">High Intensity</h3>
                <p className="text-gray-400 text-sm">Push beyond your limits with cutting-edge training methods</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-orange-600/50 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Proven Results</h3>
                <p className="text-gray-400 text-sm">Track your progress with data-driven insights</p>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-orange-600/50 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">Expert Coaches</h3>
                <p className="text-gray-400 text-sm">Learn from certified professionals who care</p>
              </div>
              <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 hover:border-orange-600/50 transition-all duration-300 hover:scale-105">
                <div className="w-12 h-12 bg-orange-600 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-white font-bold text-lg mb-2">24/7 Access</h3>
                <p className="text-gray-400 text-sm">Train on your schedule, anytime you want</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-900 to-transparent z-10"></div>
    </section>
  );
}
