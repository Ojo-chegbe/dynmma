import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { useSiteSettings } from '../hooks/useWordPress';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { data: settings } = useSiteSettings();

  const isActive = (path: string) => location.pathname === path;

  const navItems = settings?.nav_items?.length ? settings.nav_items : [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Courses', path: '/courses' },
    { name: 'Blog', path: '/blog' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-6">
          {/* Logo - Left Side */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <div className="text-2xl font-bold text-gray-900">
                <span>{settings?.brand_name || 'THEEDYMMA BRAND'}</span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation - Center */}
          <nav className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`font-medium text-sm transition-colors duration-200 hover:text-green-600 ${
                    isActive(item.path)
                      ? 'text-green-600 font-semibold'
                      : 'text-gray-700'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </nav>

          {/* CTA Button - Right Side */}
          <div className="hidden lg:flex flex-shrink-0 ml-4">
            <a
              href={`https://wa.me/${settings?.whatsapp || '2348037318480'}?text=Hello%20TheeDymma%20Brand!%20I'm%20ready%20to%20start%20my%20journey!`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 flex items-center gap-2 hover:-translate-y-0.5 hover:shadow-lg whitespace-nowrap"
            >
              <MessageCircle size={18} />
              Start Journey
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-green-600 transition-colors"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`font-medium py-3 px-4 transition-colors duration-200 rounded-lg ${
                    isActive(item.path)
                      ? 'text-green-600 bg-green-50'
                      : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gray-200">
                <a
                  href={`https://wa.me/${settings?.whatsapp || '2348037318480'}?text=Hello%20TheeDymma%20Brand!%20I'm%20ready%20to%20start%20my%20journey!`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition-all duration-200 flex items-center gap-3 justify-center w-full "
                >
                  <MessageCircle size={20} />
                  Start Your Journey
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
