const Testimonials = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Jaipur, Rajasthan",
      role: "Small Business Owner",
      rating: 5,
      text: "Sirohi Fintech helped me track all my business EMIs in one place. The credit score monitoring feature helped me improve my score from 650 to 750 in just 6 months!",
      avatar: "RK"
    },
    {
      name: "Priya Sharma",
      location: "Indore, MP",
      role: "Software Engineer",
      rating: 5,
      text: "The app is so user-friendly! I love the Hindi language support and the instant loan feature saved me during an emergency. Highly recommended!",
      avatar: "PS"
    },
    {
      name: "Amit Patel",
      location: "Ahmedabad, Gujarat",
      role: "Freelancer",
      rating: 5,
      text: "Document locker feature is amazing. All my financial documents are secure and accessible anytime. The EMI reminders never let me miss a payment.",
      avatar: "AP"
    },
    {
      name: "Sunita Devi",
      location: "Lucknow, UP",
      role: "Teacher",
      rating: 5,
      text: "As someone who wasn't tech-savvy, this app made financial management so simple. The financial education section taught me so much about credit scores.",
      avatar: "SD"
    },
    {
      name: "Vikram Singh",
      location: "Jodhpur, Rajasthan",
      role: "Entrepreneur",
      rating: 5,
      text: "Got my first business loan through Sirohi Fintech. The process was transparent and quick. Customer support is excellent too!",
      avatar: "VS"
    },
    {
      name: "Meera Agarwal",
      location: "Kota, Rajasthan",
      role: "Homemaker",
      rating: 5,
      text: "The expense tracking feature helps me manage our household budget perfectly. My husband and I both use it to stay on top of our finances.",
      avatar: "MA"
    }
  ];

  const partners = [
    { name: "HDFC Bank", logo: "🏦" },
    { name: "ICICI Bank", logo: "🏛️" },
    { name: "Bajaj Finserv", logo: "💼" },
    { name: "Tata Capital", logo: "🏢" },
    { name: "L&T Finance", logo: "🏗️" },
    { name: "Mahindra Finance", logo: "🚗" }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Testimonials */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Our Users Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join thousands of satisfied users who have transformed their financial lives with Sirohi Fintech
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.location}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">⭐</span>
                ))}
              </div>
              
              <p className="text-gray-700 text-sm leading-relaxed">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white mb-20">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Trusted by Thousands Across India
            </h3>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">50K+</div>
              <div className="text-blue-100">Happy Users</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">₹100Cr+</div>
              <div className="text-blue-100">Loans Facilitated</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">98%</div>
              <div className="text-blue-100">User Satisfaction</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-100">Support Available</div>
            </div>
          </div>
        </div>

        {/* Partners */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Trusted Partners & NBFCs
          </h3>
          <p className="text-gray-600 mb-8">
            We work with India's leading financial institutions to bring you the best loan offers
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="text-3xl mb-2">{partner.logo}</div>
              <div className="text-sm font-medium text-gray-700">{partner.name}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Join Our Success Stories?
          </h3>
          <p className="text-gray-600 mb-8">
            Start your financial transformation journey today
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-green-700 transition-all font-semibold text-lg shadow-lg">
            Download App Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;