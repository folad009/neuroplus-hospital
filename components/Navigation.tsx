import React, { useState } from 'react';
import { Menu, X, Activity } from 'lucide-react';
import { PageView } from '../types';

interface NavigationProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  onBookNow: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activePage, onNavigate, onBookNow }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: PageView.HOME, label: 'Home' },
    { id: PageView.ABOUT, label: 'About Us' },
    { id: PageView.SERVICES, label: 'Services' },
    { id: PageView.CONTACT, label: 'Contact' },
  ];

  const handleNavClick = (page: PageView) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <button 
            className="flex items-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-teal-500 rounded-lg p-1 -ml-1" 
            onClick={() => handleNavClick(PageView.HOME)}
            aria-label="Go to NeuroPlus Home"
          >
            <div className="bg-teal-700 p-2 rounded-lg mr-3">
              <Activity className="h-6 w-6 text-white" aria-hidden="true" />
            </div>
            <div className="text-left">
              <span className="block text-xl font-bold text-slate-900 tracking-tight">NeuroPlus</span>
              <span className="block text-xs text-teal-700 font-medium tracking-wider">PSYCHIATRIC CARE</span>
            </div>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                aria-current={activePage === item.id ? 'page' : undefined}
                className={`text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 rounded-md px-2 py-1 ${
                  activePage === item.id
                    ? 'text-teal-700'
                    : 'text-slate-600 hover:text-teal-700'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onBookNow}
              className="px-5 py-2.5 bg-teal-700 text-white text-sm font-medium rounded-full hover:bg-teal-800 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-700"
            >
              Get Help Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-slate-600 hover:text-slate-900 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                aria-current={activePage === item.id ? 'page' : undefined}
                className={`block w-full text-left px-3 py-4 rounded-md text-base font-medium focus:outline-none focus:ring-2 focus:ring-inset focus:ring-teal-500 ${
                  activePage === item.id
                    ? 'bg-teal-50 text-teal-800'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};