import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">VISHWARAKSHA</h3>
            <p className="text-gray-400 mb-4">
              Naturally nourishing your health with 100% pure herbal products
            </p>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>7019327963 / 9353092862</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>vishwararaksha.com@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-4">Products</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/products" className="hover:text-white">Shikakai Paste</Link></li>
              <li><Link to="/products" className="hover:text-white">Shikakai Powder</Link></li>
              <li><Link to="/products" className="hover:text-white">Hair Care</Link></li>
              <li><Link to="/products" className="hover:text-white">Natural Cosmetics</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
              <li><Link to="/privacy" className="hover:text-white">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Manufacturing */}
          <div>
            <h3 className="text-lg font-bold mb-4">Manufactured By</h3>
            <div className="text-gray-400 space-y-1">
              <p>Sri Raghavendra Soap Nut Works</p>
              <p>Siddanahalli, Madhugiri (Taluk)</p>
              <p>Tumkur - 572175, Karnataka</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>© 2025 VISHWARAKSHA. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;