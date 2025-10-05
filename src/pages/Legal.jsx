const Legal = () => {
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
            Privacy
            <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Policy
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
            Your privacy is our priority. Learn how we protect and handle your personal information.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/70 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-2xl border border-purple-100">
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-600 mb-8">
                <strong>Last updated:</strong> December 2024
              </p>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Information We Collect
              </h2>
              <div className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-200">
                <ul className="space-y-3 text-gray-700">
                  <li>• Personal information (name, email, phone number)</li>
                  <li>• Financial information (income, employment details)</li>
                  <li>• Credit information (with your consent)</li>
                  <li>• Device and usage information</li>
                  <li>• Location data (with permission)</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                How We Use Your Information
              </h2>
              <div className="bg-emerald-50 rounded-2xl p-6 mb-8 border border-emerald-200">
                <ul className="space-y-3 text-gray-700">
                  <li>• Provide and improve our services</li>
                  <li>• Process loan applications</li>
                  <li>• Send important notifications</li>
                  <li>• Personalize your experience</li>
                  <li>• Comply with legal requirements</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Data Security
              </h2>
              <div className="bg-purple-50 rounded-2xl p-6 mb-8 border border-purple-200">
                <p className="text-gray-700 mb-4">
                  We implement industry-standard security measures including:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li>• 256-bit SSL encryption</li>
                  <li>• Multi-factor authentication</li>
                  <li>• Regular security audits</li>
                  <li>• Secure data centers</li>
                  <li>• Employee access controls</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Your Rights
              </h2>
              <div className="bg-orange-50 rounded-2xl p-6 mb-8 border border-orange-200">
                <ul className="space-y-3 text-gray-700">
                  <li>• Access your personal data</li>
                  <li>• Correct inaccurate information</li>
                  <li>• Delete your account</li>
                  <li>• Withdraw consent</li>
                  <li>• Data portability</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Contact Us
              </h2>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <p className="text-gray-700 mb-4">
                  For any privacy-related questions or concerns, contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p>📧 Email: manishsirohi023@gmail.com</p>
                  <p>📞 Phone: +91 9568259784</p>
                  <p>📍 Address: Sirohi, Rajasthan, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Legal;