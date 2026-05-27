import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, Phone, Facebook, Instagram, Send } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="text-2xl font-bold">
                <span className="text-green-500">THEEDYMMA</span>
                <span className="text-yellow-400"> BRAND</span>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Empowering Nigerian entrepreneurs through comprehensive importation and exportation education. 
              Your gateway to profitable global trade starts here.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/Chidimmavera" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-500 transition-colors"
                title="Facebook: TheeDymma Brand"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/importwithdymma/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-500 transition-colors"
                title="Instagram: @importwithdymma"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://t.me/theedymmabrandchinapreoeder" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-green-500 transition-colors"
                title="Telegram: THEEDYMMA BRAND China Preorder Group"
              >
                <Send size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-300 hover:text-green-500 transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="text-gray-300 hover:text-green-500 transition-colors">Courses</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-green-500 transition-colors">Services</Link></li>
              <li><Link to="/testimonials" className="text-gray-300 hover:text-green-500 transition-colors">Success Stories</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-green-500 transition-colors">Blog</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-green-500 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
            <div className="space-y-3">
              <a 
                href="https://wa.me/2348037318480" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center text-gray-300 hover:text-green-500 transition-colors"
              >
                <MessageCircle size={18} className="mr-3" />
                WhatsApp
              </a>
              <a 
                href="mailto:theedymmabrand@gmail.com" 
                className="flex items-center text-gray-300 hover:text-green-500 transition-colors"
              >
                <Mail size={18} className="mr-3" />
                theedymmabrand@gmail.com
              </a>
              <a 
                href="tel:+2348037318480" 
                className="flex items-center text-gray-300 hover:text-green-500 transition-colors"
              >
                <Phone size={18} className="mr-3" />
                +234 803 731 8480
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2025 THEEDYMMA BRAND. All rights reserved. | Built with excellence for global entrepreneurs.
          </p>
        </div>
      </div>
    </footer>
  );
}