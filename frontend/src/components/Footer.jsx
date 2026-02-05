import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">MensWear</h3>
            <p className="text-gray-400">
              Your ultimate destination for premium men's fashion. Style meets comfort.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/products" className="text-gray-400 hover:text-white transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/products?category=Casual Wear" className="text-gray-400 hover:text-white transition">
                  Casual Wear
                </Link>
              </li>
              <li>
                <Link to="/products?category=Formal Wear" className="text-gray-400 hover:text-white transition">
                  Formal Wear
                </Link>
              </li>
              <li>
                <Link to="/products?category=Sportswear" className="text-gray-400 hover:text-white transition">
                  Sportswear
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Customer Service</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">Contact Us</li>
              <li className="text-gray-400">Shipping Policy</li>
              <li className="text-gray-400">Returns & Exchanges</li>
              <li className="text-gray-400">FAQs</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaFacebook className="text-2xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaTwitter className="text-2xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaInstagram className="text-2xl" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition">
                <FaLinkedin className="text-2xl" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} MensWear. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
