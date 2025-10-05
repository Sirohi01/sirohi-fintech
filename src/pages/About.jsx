const About = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8">
            About
            <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Sirohi Fintech
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
            Empowering India's financial future with innovative technology and personalized solutions. 
            We're building the bridge between traditional banking and modern digital finance.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-12">
              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6">
                  <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&crop=center" alt="Mission" className="w-10 h-10 rounded-lg object-cover" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
                  Our Mission
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  To democratize financial services in India by providing accessible, transparent, and 
                  user-friendly solutions that help individuals take control of their financial journey. 
                  We believe everyone deserves access to quality financial tools and education.
                </p>
              </div>

              <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 shadow-xl border border-purple-100">
                <div className="w-16 h-16 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
                  <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=100&h=100&fit=crop&crop=center" alt="Vision" className="w-10 h-10 rounded-lg object-cover" />
                </div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-4">
                  Our Vision
                </h3>
                <p className="text-gray-700 leading-relaxed text-lg">
                  To become India's most trusted financial technology platform, bridging the gap between 
                  traditional banking and modern digital solutions, especially for Tier-2 and Tier-3 cities.
                </p>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=800&fit=crop&crop=center" 
                  alt="Team working" 
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/50 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h4 className="text-2xl font-bold mb-2">Building the Future</h4>
                  <p className="text-purple-100">One financial solution at a time</p>
                </div>
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -top-8 -right-8 bg-white rounded-2xl p-6 shadow-2xl border border-purple-100">
                <div className="text-3xl font-bold text-purple-600">1M+</div>
                <div className="text-gray-600">Happy Users</div>
              </div>
              
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-2xl border border-purple-100">
                <div className="text-3xl font-bold text-emerald-600">₹500Cr+</div>
                <div className="text-gray-600">Loans Facilitated</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Why Choose Sirohi Fintech?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're not just another fintech company. We're your financial partners committed to your success.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🇮🇳",
                title: "Made for India",
                description: "Local language support with India-specific financial products and cultural understanding.",
                color: "from-orange-500 to-red-500"
              },
              {
                icon: "🔒",
                title: "Bank-Grade Security",
                description: "Military-grade encryption with multi-layer security protocols and compliance.",
                color: "from-blue-500 to-cyan-500"
              },
              {
                icon: "⚡",
                title: "Lightning Fast",
                description: "Instant loan approvals and real-time credit score updates with AI-powered processing.",
                color: "from-yellow-500 to-orange-500"
              },
              {
                icon: "🤝",
                title: "Trusted Partners",
                description: "Partnerships with leading NBFCs and banks to provide the best financial products.",
                color: "from-purple-500 to-pink-500"
              }
            ].map((item, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-2xl`}>
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Meet Our Founder
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Led by visionary entrepreneurs who understand the Indian financial landscape
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-12 shadow-2xl border border-purple-100">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="text-center md:text-left">
                  <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto md:mx-0 mb-6 shadow-2xl">
                    <img 
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face" 
                      alt="Manish Sirohi" 
                      className="w-28 h-28 rounded-full object-cover border-4 border-white"
                    />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Manish Sirohi</h3>
                  <p className="text-xl text-purple-600 font-semibold mb-4">Founder & CEO</p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    A visionary fintech entrepreneur with over 10 years of experience in financial services. 
                    Passionate about making financial services accessible to every Indian, especially in Tier-2 and Tier-3 cities.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                    <a href="mailto:manishsirohi023@gmail.com" className="flex items-center text-purple-600 hover:text-purple-700 transition-colors">
                      <span className="mr-2">📧</span>
                      manishsirohi023@gmail.com
                    </a>
                    <a href="tel:+919568259784" className="flex items-center text-emerald-600 hover:text-emerald-700 transition-colors">
                      <span className="mr-2">📞</span>
                      +91 9568259784
                    </a>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-200">
                    <h4 className="font-bold text-gray-900 mb-2">🎓 Education</h4>
                    <p className="text-gray-600">MBA in Finance, B.Tech in Computer Science</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200">
                    <h4 className="font-bold text-gray-900 mb-2">💼 Experience</h4>
                    <p className="text-gray-600">10+ years in Fintech & Banking</p>
                  </div>
                  
                  <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-200">
                    <h4 className="font-bold text-gray-900 mb-2">🏆 Achievements</h4>
                    <p className="text-gray-600">Featured in Top 40 Under 40 Entrepreneurs</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-purple-100 max-w-3xl mx-auto">
              See how we're transforming financial lives across India
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "1M+", label: "Active Users", icon: "👥" },
              { number: "₹500Cr+", label: "Loans Facilitated", icon: "💰" },
              { number: "99.9%", label: "Uptime", icon: "⚡" },
              { number: "4.8★", label: "App Rating", icon: "⭐" },
              { number: "50+", label: "Partner NBFCs", icon: "🏦" },
              { number: "24/7", label: "Support", icon: "🛟" },
              { number: "100+", label: "Cities Covered", icon: "🏙️" },
              { number: "95%", label: "User Satisfaction", icon: "😊" }
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform border border-white/20">
                  <span className="text-3xl">{stat.icon}</span>
                </div>
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
            Ready to Join Our Mission?
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Be part of India's financial revolution. Download our app and start your journey today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-4 rounded-2xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-bold text-lg shadow-2xl transform hover:-translate-y-1">
              🚀 Join Our Mission
            </button>
            <button className="border-2 border-purple-300 text-purple-600 px-10 py-4 rounded-2xl hover:bg-purple-50 transition-all duration-300 font-bold text-lg">
              📞 Contact Us
            </button>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default About;