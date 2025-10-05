const Features = () => {
  const mainFeatures = [
    {
      icon: "📊",
      title: "Smart EMI Tracker",
      description: "Track all your EMIs in one place with intelligent reminders and payment alerts",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop&crop=center",
      color: "from-blue-500 to-cyan-500",
      features: [
        "Automatic EMI detection from SMS",
        "Smart payment reminders",
        "Payment history tracking",
        "Late fee alerts",
        "Multiple bank support"
      ]
    },
    {
      icon: "📈",
      title: "Credit Score Monitor",
      description: "Real-time CIBIL score tracking with personalized improvement tips",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
      color: "from-emerald-500 to-teal-500",
      features: [
        "Real-time score updates",
        "Credit report analysis",
        "Improvement recommendations",
        "Score trend tracking",
        "Free monthly reports"
      ]
    },
    {
      icon: "🔒",
      title: "Secure Document Locker",
      description: "Bank-grade encrypted storage for all your financial documents",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&h=400&fit=crop&crop=center",
      color: "from-purple-500 to-pink-500",
      features: [
        "256-bit encryption",
        "OTP-based access",
        "Document categorization",
        "Easy sharing options",
        "Unlimited storage"
      ]
    },
    {
      icon: "💰",
      title: "Instant Micro-Loans",
      description: "Get quick loans based on your credit profile from trusted NBFC partners",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&h=400&fit=crop&crop=center",
      color: "from-orange-500 to-red-500",
      features: [
        "Instant approval process",
        "Competitive interest rates",
        "Flexible repayment terms",
        "No hidden charges",
        "Quick disbursal"
      ]
    }
  ];

  const additionalFeatures = [
    {
      icon: "📱",
      title: "Expense Management",
      description: "Smart budget tracking with AI-powered insights",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: "🎓",
      title: "Financial Education",
      description: "Learn financial literacy in Hindi and local languages",
      color: "from-indigo-500 to-purple-500"
    },
    {
      icon: "🔔",
      title: "Smart Notifications",
      description: "Intelligent alerts for payments, offers, and tips",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: "📊",
      title: "Analytics Dashboard",
      description: "Comprehensive financial insights and reports",
      color: "from-teal-500 to-cyan-500"
    },
    {
      icon: "🤖",
      title: "AI Assistant",
      description: "Personal financial advisor powered by AI",
      color: "from-violet-500 to-purple-500"
    },
    {
      icon: "🌐",
      title: "Multi-language Support",
      description: "Available in Hindi, English, and regional languages",
      color: "from-green-500 to-emerald-500"
    }
  ];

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
            Powerful
            <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Features
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
            Everything you need to manage your finances, improve your credit score, and access instant loans. 
            All powered by cutting-edge AI technology.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {mainFeatures.map((feature, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className={`inline-flex items-center bg-gradient-to-r ${feature.color} text-white px-6 py-3 rounded-full mb-6`}>
                    <span className="text-2xl mr-3">{feature.icon}</span>
                    <span className="font-semibold">Featured</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-6">
                    {feature.title}
                  </h2>
                  
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {feature.description}
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    {feature.features.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center">
                        <div className={`w-6 h-6 bg-gradient-to-r ${feature.color} rounded-full flex items-center justify-center mr-4 flex-shrink-0`}>
                          <span className="text-white text-sm">✓</span>
                        </div>
                        <span className="text-gray-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* <button className={`bg-gradient-to-r ${feature.color} text-white px-8 py-4 rounded-2xl hover:shadow-2xl transition-all duration-300 font-bold text-lg transform hover:-translate-y-1`}>
                    Learn More
                  </button> */}
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} relative`}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-[500px] object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} opacity-20`}></div>
                  </div>
                  
                  {/* Floating Card */}
                  <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 max-w-xs">
                    <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                      <span className="text-white text-xl">{feature.icon}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Smart Technology</h4>
                    <p className="text-gray-600 text-sm">Powered by AI and machine learning for better insights</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              More Amazing Features
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover additional tools and features that make Sirohi Fintech your complete financial partner
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalFeatures.map((feature, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <span className="text-white text-2xl">{feature.icon}</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed mb-6">
                  {feature.description}
                </p>
                
                {/* <button className="text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                  Explore Feature →
                </button> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Built with Cutting-Edge Technology
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform is powered by the latest technologies to ensure security, speed, and reliability
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "AI & Machine Learning", icon: "🤖", description: "Smart insights and predictions" },
              { name: "Blockchain Security", icon: "🔗", description: "Immutable transaction records" },
              { name: "Cloud Infrastructure", icon: "☁️", description: "99.9% uptime guarantee" },
              { name: "Real-time Processing", icon: "⚡", description: "Instant updates and notifications" }
            ].map((tech, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-white rounded-2xl shadow-lg flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform border border-purple-100">
                  <span className="text-3xl">{tech.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{tech.name}</h3>
                <p className="text-gray-600 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      {/* <section className="py-20 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Experience All Features
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Absolutely FREE
            </span>
          </h2>
          <p className="text-xl text-purple-100 mb-10 max-w-3xl mx-auto">
            Download our app today and discover how these powerful features can transform your financial life. 
            No credit card required, no hidden fees.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-4 rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 font-bold text-lg shadow-2xl transform hover:-translate-y-1">
              🚀 Get Started Free
            </button>
            <button className="border-2 border-white text-white px-10 py-4 rounded-2xl hover:bg-white hover:text-purple-900 transition-all duration-300 font-bold text-lg">
              📞 Contact Us
            </button>
          </div>

          <div className="mt-12 flex justify-center space-x-8 text-purple-200">
            <div className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              <span>All Features Included</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              <span>No Setup Fees</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              <span>24/7 Support</span>
            </div>
          </div>
        </div>
      </section> */}
    </div>
  );
};

export default Features;