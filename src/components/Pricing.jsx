const Pricing = () => {
  const plans = [
    {
      name: "Free Plan",
      price: "₹0",
      period: "Forever",
      description: "Perfect for getting started with basic financial management",
      features: [
        "EMI Tracking (up to 5 EMIs)",
        "Basic Credit Score Check (Monthly)",
        "Document Storage (100MB)",
        "Expense Tracking",
        "Payment Reminders",
        "Basic Financial Tips",
        "Email Support"
      ],
      buttonText: "Get Started Free",
      popular: false,
      color: "gray"
    },
    {
      name: "Premium Plan",
      price: "₹99",
      period: "per month",
      description: "Advanced features for serious financial management",
      features: [
        "Unlimited EMI Tracking",
        "Real-time Credit Score Updates",
        "Unlimited Document Storage",
        "Advanced Analytics & Insights",
        "Priority Loan Offers",
        "Personalized Financial Advice",
        "Credit Score Improvement Tips",
        "Priority Support (24/7)",
        "Multi-language Support",
        "Export Reports"
      ],
      buttonText: "Upgrade to Premium",
      popular: true,
      color: "blue"
    },
    {
      name: "Business Plan",
      price: "₹299",
      period: "per month",
      description: "For small businesses and entrepreneurs",
      features: [
        "Everything in Premium",
        "Business Loan Access",
        "GST Integration",
        "Business Credit Monitoring",
        "Bulk Document Management",
        "Team Access (up to 5 users)",
        "Advanced Business Analytics",
        "Dedicated Account Manager",
        "Custom Integrations",
        "White-label Options"
      ],
      buttonText: "Contact Sales",
      popular: false,
      color: "green"
    }
  ];

  const getColorClasses = (color, popular) => {
    if (popular) {
      return {
        border: "border-blue-500 border-2",
        button: "bg-blue-600 hover:bg-blue-700 text-white",
        badge: "bg-blue-600 text-white"
      };
    }
    
    const colors = {
      gray: {
        border: "border-gray-200",
        button: "bg-gray-600 hover:bg-gray-700 text-white",
        badge: "bg-gray-600 text-white"
      },
      green: {
        border: "border-green-200",
        button: "bg-green-600 hover:bg-green-700 text-white", 
        badge: "bg-green-600 text-white"
      }
    };
    return colors[color];
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Start free and upgrade when you need more features. No hidden fees, cancel anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const colorClasses = getColorClasses(plan.color, plan.popular);
            
            return (
              <div key={index} className={`relative bg-white rounded-2xl shadow-lg ${colorClasses.border} p-8 ${plan.popular ? 'transform scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className={`${colorClasses.badge} px-4 py-2 rounded-full text-sm font-semibold`}>
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <span className="text-green-500 mr-3 mt-1 flex-shrink-0">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors ${colorClasses.button}`}>
                  {plan.buttonText}
                </button>
              </div>
            );
          })}
        </div>

        {/* FAQ Section */}
        <div className="mt-20 bg-white rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Pricing FAQs
          </h3>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Can I change plans anytime?</h4>
              <p className="text-gray-600 text-sm">
                Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h4>
              <p className="text-gray-600 text-sm">
                Our Free Plan is available forever. Premium features come with a 7-day free trial.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">What payment methods do you accept?</h4>
              <p className="text-gray-600 text-sm">
                We accept UPI, credit/debit cards, net banking, and digital wallets.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Is my data secure?</h4>
              <p className="text-gray-600 text-sm">
                Yes, we use bank-grade 256-bit encryption and comply with all Indian data protection laws.
              </p>
            </div>
          </div>
        </div>

        {/* Enterprise CTA */}
        <div className="mt-12 text-center bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Need a Custom Solution?</h3>
          <p className="text-blue-100 mb-6">
            We offer enterprise solutions for banks, NBFCs, and large organizations.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
            Contact Enterprise Sales
          </button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;