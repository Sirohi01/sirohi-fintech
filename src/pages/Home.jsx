import Hero from '../components/Hero';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <div>
      <Hero />
      
      {/* Quick Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-red-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center text-white">
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">1M+</div>
              <div className="text-purple-100 text-sm sm:text-base">Happy Users</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">₹500Cr+</div>
              <div className="text-purple-100 text-sm sm:text-base">Loans Facilitated</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">99.9%</div>
              <div className="text-purple-100 text-sm sm:text-base">Uptime</div>
            </div>
            <div className="transform hover:scale-105 transition-transform duration-300">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2">24/7</div>
              <div className="text-purple-100 text-sm sm:text-base">Support</div>
            </div>
          </div>
        </div>
      </section>

      <Features />
      
      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Why Choose Sirohi Fintech?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the future of financial management with our cutting-edge technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop&crop=center" alt="AI Technology" className="w-12 h-12 rounded-lg object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">AI-Powered Insights</h3>
              <p className="text-gray-600 leading-relaxed">
                Advanced machine learning algorithms provide personalized financial recommendations and credit improvement strategies.
              </p>
            </div>

            <div className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
              <div className="w-20 h-20 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <img src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=100&h=100&fit=crop&crop=center" alt="Security" className="w-12 h-12 rounded-lg object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Bank-Grade Security</h3>
              <p className="text-gray-600 leading-relaxed">
                Military-grade encryption and multi-layer security protocols ensure your financial data is always protected.
              </p>
            </div>

            <div className="group bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-purple-100">
              <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=100&h=100&fit=crop&crop=center" alt="Support" className="w-12 h-12 rounded-lg object-cover" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">24/7 Expert Support</h3>
              <p className="text-gray-600 leading-relaxed">
                Round-the-clock customer support in Hindi and English with dedicated financial advisors.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Ready to Transform Your
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Financial Future?
            </span>
          </h2>
          <p className="text-xl text-purple-100 mb-10 max-w-3xl mx-auto">
            Join millions of Indians who trust Sirohi Fintech for their financial needs. 
            Start your journey today with our free app.
          </p>
          
          {/* <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-2xl hover:shadow-emerald-500/25 transform hover:-translate-y-1">
              🚀 Start Your Journey
            </button>
            <button className="border-2 border-white text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-purple-900 transition-all duration-300 shadow-2xl transform hover:-translate-y-1">
              📊 Explore Features
            </button>
          </div> */}

          <div className="mt-12 flex justify-center space-x-8">
            <div className="flex items-center text-purple-200">
              <span className="text-green-400 mr-2">✓</span>
              <span>100% Free to Start</span>
            </div>
            <div className="flex items-center text-purple-200">
              <span className="text-green-400 mr-2">✓</span>
              <span>No Hidden Charges</span>
            </div>
            <div className="flex items-center text-purple-200">
              <span className="text-green-400 mr-2">✓</span>
              <span>Instant Setup</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;