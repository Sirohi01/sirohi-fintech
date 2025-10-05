const Blog = () => {
  const blogPosts = [
    {
      title: "CIBIL Score कैसे बढ़ाएं? Complete Guide 2024",
      excerpt: "अपना CIBIL score 750+ तक बढ़ाने के proven तरीके जानें। EMI payment, credit utilization और अन्य important factors की जानकारी।",
      category: "Credit Score",
      readTime: "5 min read",
      date: "Dec 15, 2024",
      image: "📊",
      color: "blue"
    },
    {
      title: "EMI vs Lump Sum Payment: कौन सा बेहतर?",
      excerpt: "Loan repayment के लिए EMI और lump sum payment के फायदे-नुकसान समझें। अपनी financial situation के अनुसार सही choice करें।",
      category: "Loan Management",
      readTime: "4 min read", 
      date: "Dec 12, 2024",
      image: "💰",
      color: "green"
    },
    {
      title: "Emergency Fund क्यों जरूरी है? कैसे बनाएं?",
      excerpt: "Financial emergency के लिए emergency fund का महत्व और इसे कैसे systematically build करें। 6 months का expense save करने की strategy।",
      category: "Financial Planning",
      readTime: "6 min read",
      date: "Dec 10, 2024", 
      image: "🛡️",
      color: "purple"
    },
    {
      title: "Personal Loan vs Credit Card: कब कौन सा use करें?",
      excerpt: "Personal loan और credit card के बीच comparison। Interest rates, repayment terms और usage scenarios की detailed analysis।",
      category: "Loans",
      readTime: "5 min read",
      date: "Dec 8, 2024",
      image: "💳",
      color: "orange"
    },
    {
      title: "Tax Saving के बेहतरीन तरीके 2024",
      excerpt: "Section 80C, 80D और अन्य tax saving options की complete guide। ELSS, PPF, NSC और life insurance के benefits।",
      category: "Tax Planning", 
      readTime: "7 min read",
      date: "Dec 5, 2024",
      image: "📋",
      color: "indigo"
    },
    {
      title: "Digital Payment Security: Safe रहने के Tips",
      excerpt: "UPI, net banking और digital wallet का safe use कैसे करें। Fraud से बचने के लिए important security measures।",
      category: "Digital Security",
      readTime: "4 min read",
      date: "Dec 3, 2024",
      image: "🔒",
      color: "pink"
    }
  ];

  const categories = [
    "All", "Credit Score", "Loan Management", "Financial Planning", 
    "Loans", "Tax Planning", "Digital Security"
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600", 
      purple: "bg-purple-100 text-purple-600",
      orange: "bg-orange-100 text-orange-600",
      indigo: "bg-indigo-100 text-indigo-600",
      pink: "bg-pink-100 text-pink-600"
    };
    return colors[color];
  };

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Financial Education & Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn about personal finance, credit management, and smart money decisions with our expert guides
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                index === 0 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {blogPosts.map((post, index) => (
            <article key={index} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden group">
              <div className="p-6">
                {/* Category & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getColorClasses(post.color)}`}>
                    {post.category}
                  </span>
                  <div className="text-2xl">{post.image}</div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Meta Info */}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </div>

              {/* Read More Button */}
              <div className="px-6 pb-6">
                <button className="text-blue-600 font-medium text-sm hover:text-blue-700 transition-colors">
                  Read More →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Stay Updated with Financial Tips
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Get weekly financial tips, market updates, and exclusive guides delivered to your inbox in Hindi and English
          </p>
          
          <div className="max-w-md mx-auto flex gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Subscribe
            </button>
          </div>
          
          <p className="text-blue-100 text-xs mt-4">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>

        {/* Popular Topics */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">
            Popular Financial Topics
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { topic: "Credit Score Tips", icon: "📈", count: "25 Articles" },
              { topic: "EMI Calculator", icon: "🧮", count: "10 Guides" },
              { topic: "Loan Eligibility", icon: "✅", count: "15 Articles" },
              { topic: "Investment Basics", icon: "💎", count: "20 Guides" },
              { topic: "Tax Saving", icon: "💰", count: "12 Articles" },
              { topic: "Insurance Guide", icon: "🛡️", count: "8 Articles" },
              { topic: "Budget Planning", icon: "📊", count: "18 Guides" },
              { topic: "Digital Banking", icon: "📱", count: "14 Articles" }
            ].map((item, index) => (
              <div key={index} className="bg-white p-4 rounded-lg text-center hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">{item.icon}</div>
                <h4 className="font-medium text-gray-900 text-sm mb-1">{item.topic}</h4>
                <p className="text-xs text-gray-500">{item.count}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;