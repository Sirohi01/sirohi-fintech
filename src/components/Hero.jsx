const Hero = () => {
  return (
    <section className="pt-20 pb-10 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 min-h-screen flex items-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <div className="inline-flex items-center bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-300/30 rounded-full px-4 sm:px-6 py-2 mb-6 sm:mb-8">
              <span className="text-yellow-400 mr-2">⭐</span>
              <span className="text-white text-xs sm:text-sm font-medium">India's #1 Fintech Platform</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 sm:mb-8">
              Your Complete
              <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
                Financial Partner
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-purple-100 leading-relaxed mb-8 sm:mb-10 max-w-2xl mx-auto lg:mx-0">
              Track EMIs, monitor credit score, secure document storage, and get instant micro-loans. 
              All in one powerful platform designed for modern India.
            </p>
            
            {/* Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">📊</span>
                </div>
                <div className="min-w-0">
                  <div className="text-white font-semibold text-sm sm:text-base">EMI Tracker</div>
                  <div className="text-purple-200 text-xs sm:text-sm">Smart Reminders</div>
                </div>
              </div>
              
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">📈</span>
                </div>
                <div className="min-w-0">
                  <div className="text-white font-semibold text-sm sm:text-base">Credit Score</div>
                  <div className="text-purple-200 text-xs sm:text-sm">Real-time Monitor</div>
                </div>
              </div>
              
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">🔒</span>
                </div>
                <div className="min-w-0">
                  <div className="text-white font-semibold text-sm sm:text-base">Document Locker</div>
                  <div className="text-purple-200 text-xs sm:text-sm">Secure Storage</div>
                </div>
              </div>
              
              <div className="flex items-center bg-white/10 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-lg sm:rounded-xl flex items-center justify-center mr-3 sm:mr-4 flex-shrink-0">
                  <span className="text-white text-lg sm:text-xl">💰</span>
                </div>
                <div className="min-w-0">
                  <div className="text-white font-semibold text-sm sm:text-base">Instant Loans</div>
                  <div className="text-purple-200 text-xs sm:text-sm">Quick Approval</div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            {/* <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center lg:justify-start mb-8 sm:mb-10">
              <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 font-bold text-base sm:text-lg shadow-2xl hover:shadow-emerald-500/25 transform hover:-translate-y-1">
                🚀 Get Started Free
              </button>
              <button className="border-2 border-white/30 text-white px-6 sm:px-8 lg:px-10 py-3 sm:py-4 rounded-xl sm:rounded-2xl hover:bg-white/10 hover:border-white/50 transition-all duration-300 font-bold text-base sm:text-lg backdrop-blur-sm">
                📊 View Features
              </button>
            </div> */}

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-purple-200 text-sm sm:text-base">
              <div className="flex items-center justify-center lg:justify-start">
                <span className="text-yellow-400 mr-2">📧</span>
                <span className="break-all sm:break-normal">manishsirohi023@gmail.com</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start">
                <span className="text-green-400 mr-2">📞</span>
                <span>+91 9568259784</span>
              </div>
            </div>
          </div>

          {/* Right Content - Enhanced App Interface */}
          <div className="relative order-1 lg:order-2">
            {/* Main Phone Mockup */}
            <div className="relative mx-auto w-64 sm:w-72 lg:w-80 h-[480px] sm:h-[540px] lg:h-[600px] bg-gradient-to-br from-gray-900 to-black rounded-[2.5rem] lg:rounded-[3rem] p-2 shadow-2xl">
              <div className="w-full h-full bg-white rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden relative">
                {/* Status Bar */}
                <div className="bg-gradient-to-r from-purple-600 to-pink-600 h-10 sm:h-12 flex items-center justify-between px-4 sm:px-6 text-white text-xs sm:text-sm">
                  <span>9:41</span>
                  <span className="font-semibold">Sirohi Fintech</span>
                  <span>100%</span>
                </div>
                
                {/* App Content */}
                <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-800">Good Morning!</h3>
                      <p className="text-gray-600 text-sm sm:text-base">Manish Sirohi</p>
                    </div>
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold text-sm sm:text-base">MS</span>
                    </div>
                  </div>
                  
                  {/* Credit Score Card */}
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-4 rounded-2xl text-white">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-blue-100">Credit Score</span>
                      <span className="text-2xl font-bold">750</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div className="bg-white h-2 rounded-full" style={{width: '75%'}}></div>
                    </div>
                    <p className="text-blue-100 text-sm mt-2">Excellent! Keep it up</p>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200">
                      <div className="text-emerald-600 text-2xl mb-2">📊</div>
                      <div className="text-sm font-semibold text-gray-800">EMI Tracker</div>
                      <div className="text-xs text-gray-600">3 Active</div>
                    </div>
                    
                    <div className="bg-orange-50 p-4 rounded-xl border border-orange-200">
                      <div className="text-orange-600 text-2xl mb-2">💰</div>
                      <div className="text-sm font-semibold text-gray-800">Quick Loan</div>
                      <div className="text-xs text-gray-600">₹50K Available</div>
                    </div>
                  </div>
                  
                  {/* Recent Activity */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-800">Recent Activity</h4>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                          <span className="text-white text-xs">✓</span>
                        </div>
                        <div>
                          <div className="text-sm font-medium">EMI Paid</div>
                          <div className="text-xs text-gray-500">HDFC Bank</div>
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">₹15,000</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 sm:-top-6 lg:-top-8 -right-4 sm:-right-6 lg:-right-8 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl animate-bounce">
              <span className="text-xl sm:text-2xl lg:text-3xl">💰</span>
            </div>
            <div className="absolute -bottom-4 sm:-bottom-6 lg:-bottom-8 -left-4 sm:-left-6 lg:-left-8 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <span className="text-lg sm:text-xl lg:text-2xl">📈</span>
            </div>
            <div className="absolute top-1/2 -right-2 sm:-right-3 lg:-right-4 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-xl">
              <span className="text-base sm:text-lg lg:text-xl">🔒</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;