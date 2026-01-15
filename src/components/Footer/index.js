import { FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="bg-[#0f1218] text-gray-300 py-16 text-[15px]">
            <div className="container mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Column */}
                    <div className="space-y-6">
                        <div className="flex items-center space-x-2">
                            {/* Image Logo */}
                            <img
                                src="/footer-logo.png"
                                alt="OnlineAds360"
                                className="h-14 md:h-16 w-auto object-contain"
                            />
                        </div>
                        <p className="text-gray-400 leading-relaxed pr-4 max-w-xs">
                            The all-in-one platform for small business growth and marketing success.
                        </p>
                        {/* Social Icons */}
                        <div className="flex space-x-5 pt-2">
                            <a href="#" className="text-gray-500 hover:text-white transition-colors"><FaTwitter size={18} /></a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors"><FaFacebookF size={18} /></a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors"><FaLinkedinIn size={18} /></a>
                            <a href="#" className="text-gray-500 hover:text-white transition-colors"><FaInstagram size={18} /></a>
                        </div>
                    </div>

                    {/* Product Column */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Product</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Templates</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
                        </ul>
                    </div>

                    {/* Support Column */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Support</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Status</a></li>
                        </ul>
                    </div>

                    {/* Company Column */}
                    <div>
                        <h3 className="text-white font-bold mb-6">Company</h3>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col items-center md:flex-row md:justify-between text-sm text-gray-500 space-y-4 md:space-y-0">
                    <p>© 2024 OnlineAds360. All rights reserved.</p>
                    <p>Designed & Developed By <span className="text-gray-400">Webcros</span></p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
