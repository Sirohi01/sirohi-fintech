const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      title: "Download & Register",
      description: "Download the Sirohi Fintech app from Play Store or App Store. Register with your mobile number and complete OTP verification in seconds.",
      icon: "📱",
      color: "from-blue-500 to-cyan-500",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&crop=center",
      details: [
        "Available on Android & iOS",
        "Quick OTP verification",
        "Secure registration process",
        "Multi-language support"
      ]
    },
    {
      step: "02", 
      title: "Complete Your Profile",
      description: "Add your basic details like name, age, city, monthly income, and employment type. Give consent for accessing your credit information.",
      icon: "�",
      color: "from-emerald-500 to-teal-500",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop&crop=center",
      details: [
        "Simple profile setup",
        "Income verification",
        "Employment details",
        "Privacy-first approach"
      ]
    },
    {
      step: "03",
      title: "View Your Dashboard",
      description: "Access your personalized dashboard showing credit score, active EMIs, expense summary, and AI-powered financial insights.",
      icon: "�",
      color: "from-purple-500 to-pink-500",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center",
      details: [
        "Real-time credit score",
        "EMI overview",
        "Expense tracking",
        "Personalized insights"
      ]
    },
    {
      step: "04",
      title: "Manage Your Finances",
      description: "Track EMIs, upload important documents to secure locker, set budgets, and receive smart alerts for due dates and spending patterns.",
      icon: "💰",
      color: "from-orange-500 to-red-500",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop&crop=center",
      details: [
        "EMI tracking & reminders",
        "Document storage",
        "Budget management",
        "Smart notifications"
      ]
    },
    {
      step: "05",
      title: "Access Instant Loans",
      description: "Get personalized loan offers based on your credit profile, check eligibility instantly, and apply through our trusted NBFC partners.",
      icon: "🚀",
      color: "from-pink-500 to-rose-500",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=300&fit=crop&crop=center",
      details: [
        "Instant loan approval",
        "Competitive rates",
        "Trusted partners",
        "Quick disbursal"
      ]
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
            How It
            <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Works
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
            Get started in just 5 simple steps and take control of your financial future. 
            Our streamlined process makes financial management effortless.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {steps.map((step, index) => (
              <div key={index} className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                {/* Content */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <div className={`inline-flex items-center bg-gradient-to-r ${step.color} text-white px-6 py-3 rounded-full mb-6`}>
                    <span className="text-2xl mr-3">{step.icon}</span>
                    <span className="font-bold">STEP {step.step}</span>
                  </div>
                  
                  <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent mb-6">
                    {step.title}
                  </h2>
                  
                  <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                    {step.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {step.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center">
                        <div className={`w-6 h-6 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mr-3 flex-shrink-0`}>
                          <span className="text-white text-sm">✓</span>
                        </div>
                        <span className="text-gray-700 font-medium text-sm">{detail}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button className={`bg-gradient-to-r ${step.color} text-white px-8 py-4 rounded-2xl hover:shadow-2xl transition-all duration-300 font-bold text-lg transform hover:-translate-y-1`}>
                    {index === 0 ? 'Get Started' : index === steps.length - 1 ? 'Apply for Loan' : 'Learn More'}
                  </button>
                </div>

                {/* Image */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1' : ''} relative`}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img 
                      src={step.image} 
                      alt={step.title}
                      className="w-full h-[500px] object-cover"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${step.color} opacity-20`}></div>
                  </div>
                  
                  {/* Step Number */}
                  <div className={`absolute -top-8 -left-8 w-20 h-20 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center shadow-2xl`}>
                    <span className="text-white text-2xl font-bold">{step.step}</span>
                  </div>
                  
                  {/* Floating Info */}
                  <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-2xl border border-gray-100 max-w-xs">
                    <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mb-4`}>
                      <span className="text-white text-xl">{step.icon}</span>
                    </div>
                    <h4 className="font-bold text-gray-900 mb-2">Quick & Easy</h4>
                    <p className="text-gray-600 text-sm">Complete this step in under 2 minutes</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Your Journey Timeline
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how quickly you can transform your financial life with Sirohi Fintech
            </p>
          </div>

          {/* Desktop Timeline */}
          <div className="hidden lg:block relative">
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform -translate-y-1/2"></div>
            
            <div className="grid grid-cols-5 gap-4">
              {steps.map((step, index) => (
                <div key={index} className="relative text-center">
                  <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10`}>
                    <span className="text-white text-2xl">{step.icon}</span>
                  </div>
                  
                  <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                    <div className="text-sm font-bold text-gray-400 mb-2">STEP {step.step}</div>
                    <h3 className="font-bold text-gray-900 mb-2 text-sm">{step.title}</h3>
                    <p className="text-gray-600 text-xs leading-relaxed">{step.description.substring(0, 80)}...</p>
                    <div className="mt-4 text-xs text-purple-600 font-semibold">~2 minutes</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Timeline */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-full flex items-center justify-center flex-shrink-0`}>
                  <span className="text-white text-lg">{step.icon}</span>
                </div>
                
                <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <div className="flex items-center mb-2">
                    <span className="text-xs font-bold text-gray-400 mr-3">STEP {step.step}</span>
                    <span className="text-xs text-purple-600 font-semibold">~2 minutes</span>
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Journey Comparison */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
              Your Financial Transformation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the difference Sirohi Fintech makes in your financial journey
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-red-400 to-orange-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-white text-3xl">😰</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Before Sirohi</h3>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-red-100">
                <ul className="text-gray-600 space-y-3 text-left">
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Scattered financial information</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Missed EMI payments</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Poor credit awareness</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>Difficult loan access</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-red-500 mr-3 mt-1">✗</span>
                    <span>No financial planning</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl animate-pulse">
                <span className="text-white text-3xl">⚡</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">With Sirohi</h3>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-blue-100">
                <ul className="text-gray-600 space-y-3 text-left">
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 mt-1">⚡</span>
                    <span>Centralized financial hub</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 mt-1">⚡</span>
                    <span>Smart payment reminders</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 mt-1">⚡</span>
                    <span>Real-time credit monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 mt-1">⚡</span>
                    <span>Instant loan approvals</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-500 mr-3 mt-1">⚡</span>
                    <span>AI-powered insights</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="text-white text-3xl">🚀</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Your Future</h3>
              <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-green-100">
                <ul className="text-gray-600 space-y-3 text-left">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Improved credit score</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Better loan terms</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Financial independence</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Wealth building</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-3 mt-1">✓</span>
                    <span>Peace of mind</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your
            <span className="block bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Financial Journey?
            </span>
          </h2>
          <p className="text-xl text-purple-100 mb-10 max-w-3xl mx-auto">
            Join over 1 million Indians who have already transformed their financial lives. 
            Your journey to financial freedom starts with a single download.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-10 py-4 rounded-2xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 font-bold text-lg shadow-2xl transform hover:-translate-y-1">
              🚀 Start Step 1 - Get Started
            </button>
            <button className="border-2 border-white text-white px-10 py-4 rounded-2xl hover:bg-white hover:text-purple-900 transition-all duration-300 font-bold text-lg">
              📞 Need Help?
            </button>
          </div>

          <div className="mt-12 flex justify-center space-x-8 text-purple-200">
            <div className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              <span>5 Minutes Setup</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              <span>100% Free to Start</span>
            </div>
            <div className="flex items-center">
              <span className="text-green-400 mr-2">✓</span>
              <span>Instant Access</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;