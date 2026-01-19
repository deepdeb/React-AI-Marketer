import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaGithub, FaRobot } from 'react-icons/fa';

export default function Footer() {
    const footerLinks = {
        Product: [
            { label: 'Features', href: '#features' },
            { label: 'How It Works', href: '#how-it-works' },
            { label: 'Pricing', href: '#pricing' },
            { label: 'API Docs', href: '#' },
        ],
        Company: [
            { label: 'About Us', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Press', href: '#' },
            { label: 'Contact', href: '#' },
        ],
        Resources: [
            { label: 'Blog', href: '#' },
            { label: 'Help Center', href: '#' },
            { label: 'Community', href: '#' },
            { label: 'Privacy Policy', href: '#' },
        ],
        Legal: [
            { label: 'Terms of Service', href: '#' },
            { label: 'Privacy Policy', href: '#' },
            { label: 'Cookie Policy', href: '#' },
            { label: 'GDPR', href: '#' },
        ],
    };

    const socialLinks = [
        { icon: <FaFacebook />, href: '#', label: 'Facebook' },
        { icon: <FaTwitter />, href: '#', label: 'Twitter' },
        { icon: <FaLinkedin />, href: '#', label: 'LinkedIn' },
        { icon: <FaInstagram />, href: '#', label: 'Instagram' },
        { icon: <FaGithub />, href: '#', label: 'GitHub' },
    ];

    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Logo and Description */}
                    <div className="lg:col-span-2">
                        <div className="flex items-center mb-4">
                            <FaRobot className="text-3xl text-blue-400 mr-2" />
                            <span className="text-2xl font-bold">AIDvert</span>
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            AI-powered marketing automation platform that helps businesses create, 
                            optimize, and scale their digital advertising campaigns.
                        </p>
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="text-gray-400 hover:text-white transition-colors"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Footer Links */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-bold text-lg mb-4">{category}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-gray-400 hover:text-white transition-colors"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter Subscription */}
                <div className="mt-12 pt-8 border-t border-gray-800">
                    <div className="md:flex md:items-center md:justify-between">
                        <div className="mb-6 md:mb-0">
                            <h3 className="text-lg font-bold mb-2">Stay updated with marketing insights</h3>
                            <p className="text-gray-400">Subscribe to our newsletter for the latest tips and updates.</p>
                        </div>
                        <form className="flex gap-2 max-w-md">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-2 rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <button
                                type="submit"
                                className="bg-linear-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-bold hover:opacity-90 transition-opacity"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-gray-800">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm">
                            © {new Date().getFullYear()} AIDvert. All rights reserved.
                        </p>
                        <div className="flex items-center space-x-6 mt-4 md:mt-0">
                            <span className="text-gray-400 text-sm">English</span>
                            <span className="text-gray-400 text-sm">USD $</span>
                            <button className="text-blue-400 hover:text-blue-300 text-sm">
                                Accessibility
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}