import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-gold-400 font-serif mb-4">
              Mani Botique
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Graceful blouses, crafted with love. We specialize in exquisite maggam works, 
              computer embroidery, and custom designer dresses that celebrate the elegance 
              of every woman.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors">
                <MessageCircle className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-gold-400 transition-colors">About Us</Link></li>
              <li><Link to="/size-guide" className="text-gray-300 hover:text-gold-400 transition-colors">Size Guide</Link></li>
              <li><Link to="/policies" className="text-gray-300 hover:text-gold-400 transition-colors">Shipping Policy</Link></li>
              <li><Link to="/policies" className="text-gray-300 hover:text-gold-400 transition-colors">Return Policy</Link></li>
              <li><Link to="/policies" className="text-gray-300 hover:text-gold-400 transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold-400">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-gold-400" />
                <span className="text-gray-300">+91 6305771828</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-gold-400" />
                <span className="text-gray-300">manibotique@gmail.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-gold-400 mt-1" />
                <span className="text-gray-300">
                  Yadava Street 1st Line<br />
                  Pearls High School Backside<br />
                  D/NO : 62-25-1241 - Guntur AP 522001
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Mani Botique. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link to="/policies" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">
                Terms & Conditions
              </Link>
              <Link to="/policies" className="text-gray-400 hover:text-gold-400 text-sm transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;