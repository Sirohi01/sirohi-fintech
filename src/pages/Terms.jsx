const Terms = () => {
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
            Terms of
            <span className="block bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 bg-clip-text text-transparent">
              Service
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 max-w-4xl mx-auto leading-relaxed">
            Please read these terms carefully before using our services. By using Sirohi Fintech, you agree to these terms.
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
                Acceptance of Terms
              </h2>
              <div className="bg-blue-50 rounded-2xl p-6 mb-8 border border-blue-200">
                <p className="text-gray-700">
                  By accessing and using the Sirohi Fintech application and services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Service Description
              </h2>
              <div className="bg-emerald-50 rounded-2xl p-6 mb-8 border border-emerald-200">
                <p className="text-gray-700 mb-4">
                  Sirohi Fintech provides:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li>• EMI tracking and management services</li>
                  <li>• Credit score monitoring</li>
                  <li>• Secure document storage</li>
                  <li>• Loan facilitation through partner NBFCs</li>
                  <li>• Financial education and insights</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                User Responsibilities
              </h2>
              <div className="bg-purple-50 rounded-2xl p-6 mb-8 border border-purple-200">
                <ul className="space-y-3 text-gray-700">
                  <li>• Provide accurate and complete information</li>
                  <li>• Maintain the confidentiality of your account</li>
                  <li>• Use the service only for lawful purposes</li>
                  <li>• Comply with all applicable laws and regulations</li>
                  <li>• Notify us of any unauthorized use of your account</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Loan Services
              </h2>
              <div className="bg-orange-50 rounded-2xl p-6 mb-8 border border-orange-200">
                <p className="text-gray-700 mb-4">
                  Important information about loan services:
                </p>
                <ul className="space-y-3 text-gray-700">
                  <li>• Sirohi Fintech is a technology platform that facilitates loans</li>
                  <li>• Loans are provided by our NBFC partners</li>
                  <li>• All loan terms are subject to partner approval</li>
                  <li>• Interest rates and terms vary by lender</li>
                  <li>• We do not guarantee loan approval</li>
                </ul>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Limitation of Liability
              </h2>
              <div className="bg-red-50 rounded-2xl p-6 mb-8 border border-red-200">
                <p className="text-gray-700">
                  Sirohi Fintech shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your use of the service.
                </p>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Termination
              </h2>
              <div className="bg-yellow-50 rounded-2xl p-6 mb-8 border border-yellow-200">
                <p className="text-gray-700">
                  We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. You may also terminate your account at any time by contacting us.
                </p>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-6">
                Contact Information
              </h2>
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <p className="text-gray-700 mb-4">
                  For questions about these Terms of Service, contact us:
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

export default Terms;