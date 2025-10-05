import { Link } from 'react-router-dom';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        company: [
            { name: 'About Us', href: '/about' },
            { name: 'Our Team', href: '/about' },
            { name: 'Careers', href: '/contact' },
            { name: 'Press', href: '/blog' },
            { name: 'Contact', href: '/contact' }
        ],
        products: [
            { name: 'EMI Tracker', href: '/features' },
            { name: 'Credit Score', href: '/features' },
            { name: 'Document Locker', href: '/features' },
            { name: 'Instant Loans', href: '/features' },
            { name: 'Financial Education', href: '/blog' }
        ],
        support: [
            { name: 'Help Center', href: '/faq' },
            { name: 'User Guide', href: '/how-it-works' },
            { name: 'API Documentation', href: '/contact' },
            { name: 'System Status', href: '/contact' },
            { name: 'Bug Reports', href: '/contact' }
        ],
        legal: [
            { name: 'Privacy Policy', href: '/privacy' },
            { name: 'Terms of Service', href: '/terms' },
            { name: 'Cookie Policy', href: '/privacy' },
            { name: 'Data Protection', href: '/privacy' },
            { name: 'Compliance', href: '/privacy' }
        ]
    };

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Main Footer Content */}
                <div className="grid lg:grid-cols-5 gap-8 mb-12">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="mb-6">
                            <h3 className="text-2xl font-bold text-white mb-2">
                                Sirohi <span className="text-green-400">Fintech</span>
                            </h3>
                            <p className="text-gray-400 leading-relaxed">
                                India's most trusted financial technology platform. Empowering millions with
                                smart financial solutions, credit monitoring, and instant loans.
                            </p>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-3 mb-6">
                            <div className="flex items-center">
                                <span className="text-blue-400 mr-3">📧</span>
                                <span className="text-gray-300">manishsirohi023@gmail.com</span>
                            </div>
                            <div className="flex items-center">
                                <span className="text-green-400 mr-3">📞</span>
                                <span className="text-gray-300">+91 9568259784</span>
                            </div>
                            <div className="flex items-center">
                                <span className="text-purple-400 mr-3">📍</span>
                                <span className="text-gray-300">Sirohi, Rajasthan, India</span>
                            </div>
                        </div>

                        {/* Quick Actions */}
                        {/* <div className="flex flex-col sm:flex-row gap-3">
                            <button className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 px-6 py-3 rounded-lg transition-colors flex items-center text-white font-semibold">
                                <span className="mr-2">🚀</span>
                                <span>Get Started</span>
                            </button>
                            <button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-6 py-3 rounded-lg transition-colors flex items-center text-white font-semibold">
                                <span className="mr-2">📞</span>
                                <span>Contact Us</span>
                            </button>
                        </div> */}
                    </div>

                    {/* Links Sections */}
                    <div>
                        <h4 className="font-semibold text-white mb-4">Company</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Products</h4>
                        <ul className="space-y-2">
                            {footerLinks.products.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Support</h4>
                        <ul className="space-y-2">
                            {footerLinks.support.map((link, index) => (
                                <li key={index}>
                                    <Link to={link.href} className="text-gray-400 hover:text-white transition-colors text-sm">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter Signup */}
                <div className="bg-gray-800 rounded-2xl p-8 mb-12">
                    <div className="text-center mb-6">
                        <h3 className="text-xl font-bold text-white mb-2">
                            Stay Updated with Financial Tips
                        </h3>
                        {/* <p className="text-gray-400">
                            Get weekly insights, market updates, and exclusive offers in your inbox
                        </p> */}
                    </div>

                    {/* <div className="max-w-md mx-auto flex gap-3">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-1 px-4 py-3 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
                        />
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                            Subscribe
                        </button>
                    </div> */}
                </div>

                {/* Social Media & Certifications */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-8 border-b border-gray-800">
                    {/* Social Media */}
                    <div className="flex items-center space-x-4 mb-4 md:mb-0">
                        <span className="text-gray-400 text-sm">Follow us:</span>
                        <div className="flex space-x-3">
                            <button className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
                                <span>📘</span>
                            </button>
                            <button className="w-10 h-10 bg-gray-800 hover:bg-blue-400 rounded-full flex items-center justify-center transition-colors">
                                <span>🐦</span>
                            </button>
                            <button className="w-10 h-10 bg-gray-800 hover:bg-blue-700 rounded-full flex items-center justify-center transition-colors">
                                <span>💼</span>
                            </button>
                            <button className="w-10 h-10 bg-gray-800 hover:bg-pink-600 rounded-full flex items-center justify-center transition-colors">
                                <span>📷</span>
                            </button>
                            <button className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                                <span>📺</span>
                            </button>
                        </div>
                    </div>

                    {/* Certifications */}
                    <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <span className="text-green-400">🔒</span>
                            <span className="text-gray-400 text-sm">SSL Secured</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-blue-400">🛡️</span>
                            <span className="text-gray-400 text-sm">RBI Compliant</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-purple-400">✅</span>
                            <span className="text-gray-400 text-sm">ISO 27001</span>
                        </div>
                    </div>
                </div>

                {/* Legal Links */}
                <div className="flex flex-wrap justify-center gap-6 mb-8">
                    {footerLinks.legal.map((link, index) => (
                        <Link
                            key={index}
                            to={link.href}
                            className="text-gray-400 hover:text-white transition-colors text-sm"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="text-center text-gray-400 text-sm">
                    <p className="mb-2">
                        © {currentYear} Sirohi Fintech. All rights reserved.
                    </p>
                    <p className="text-xs">
                        Made with ❤️ in India for India. Empowering financial inclusion across Tier-2 and Tier-3 cities.
                    </p>
                    <p className="text-xs mt-2">
                        Sirohi Fintech is a technology platform that facilitates financial services.
                        Loans are provided by our NBFC partners subject to their terms and conditions.
                    </p>
                </div>

                {/* Language Selector */}
                {/* <div className="text-center mt-6">
                    <div className="inline-flex items-center space-x-2 bg-gray-800 rounded-lg px-4 py-2">
                        <span className="text-gray-400 text-sm">🌐</span>
                        <select className="bg-transparent text-gray-300 text-sm focus:outline-none">
                            <option value="hi">हिंदी</option>
                            <option value="en">English</option>
                            <option value="mr">मराठी</option>
                            <option value="gu">ગુજરાતી</option>
                        </select>
                    </div>
                </div> */}
            </div>
        </footer>
    );
};

export default Footer;