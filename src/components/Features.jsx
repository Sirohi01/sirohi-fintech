const Features = () => {
  const features = [
    {
      icon: "📊",
      title: "EMI Tracker",
      description: "Track all your EMIs in one place with smart reminders and payment alerts",
      color: "blue"
    },
    {
      icon: "📈",
      title: "Credit Score Monitor",
      description: "Real-time CIBIL score tracking with personalized improvement tips",
      color: "green"
    },
    {
      icon: "🔒",
      title: "Document Locker",
      description: "Secure encrypted storage for all your financial documents with OTP access",
      color: "purple"
    },
    {
      icon: "💰",
      title: "Instant Micro-Loans",
      description: "Get quick loans based on your credit profile from trusted NBFC partners",
      color: "orange"
    },
    {
      icon: "📱",
      title: "Expense Management",
      description: "Smart budget tracking with AI-powered insights and spending analysis",
      color: "pink"
    },
    {
      icon: "🎓",
      title: "Financial Education",
      description: "Learn financial literacy in Hindi and local languages with expert guidance",
      color: "indigo"
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
      green: "bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white",
      purple: "bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
      orange: "bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white",
      pink: "bg-pink-100 text-pink-600 group-hover:bg-pink-600 group-hover:text-white",
      indigo: "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white"
    };
    return colors[color];
  };

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Your Financial Success
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to manage your finances, improve your credit score, and access instant loans
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-300 ${getColorClasses(feature.color)}`}>
                <span className="text-2xl">{feature.icon}</span>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
              
              <div className="mt-6">
                <button className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Feature Highlights */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Why Sirohi Fintech Stands Out
            </h3>
            <p className="text-blue-100 text-lg">
              Built specifically for Indian users with local insights and partnerships
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🇮🇳</span>
              </div>
              <h4 className="font-semibold mb-2">Made for India</h4>
              <p className="text-blue-100 text-sm">
                Hindi & regional language support with India-specific financial products
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">🔐</span>
              </div>
              <h4 className="font-semibold mb-2">Bank-Grade Security</h4>
              <p className="text-blue-100 text-sm">
                256-bit encryption with secure OTP verification for all transactions
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl">⚡</span>
              </div>
              <h4 className="font-semibold mb-2">Lightning Fast</h4>
              <p className="text-blue-100 text-sm">
                Instant loan approvals and real-time credit score updates
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;