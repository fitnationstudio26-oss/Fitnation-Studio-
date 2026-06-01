import { Activity, Dumbbell, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { ViewState } from '../types';

interface NavigationProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export default function Navigation({ currentView, setView }: NavigationProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: ViewState }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Workouts', view: 'workouts' },
    { label: 'Tools', view: 'tools' },
    { label: 'Pricing', view: 'pricing' },
    { label: 'About', view: 'about' },
  ];

  const handleNavClick = (view: ViewState) => {
    setView(view);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-brand-blue-dark text-white sticky top-0 z-50 shadow-lg h-16 flex items-center">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer gap-3" onClick={() => setView('home')}>
            <div className="w-10 h-10 bg-brand-yellow flex items-center justify-center rounded-lg shadow-inner">
              <span className="text-[#001e38] font-black text-xl">FN</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-xl leading-none tracking-tight uppercase">Fitnation</span>
              <span className="text-[10px] uppercase tracking-widest opacity-70">International Studio</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 justify-center">
            <div className="flex items-baseline space-x-8 text-sm font-semibold uppercase tracking-wider">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => setView(item.view)}
                  className={`pb-1 transition-colors ${
                    currentView === item.view
                      ? 'text-brand-yellow border-b-2 border-brand-yellow'
                      : 'text-gray-300 hover:text-brand-yellow opacity-70 hover:opacity-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-bold border border-white/30 px-4 py-2 rounded-full hover:bg-white hover:text-brand-blue-dark transition-colors">
              Login
            </button>
            <button
              onClick={() => setView('pricing')}
              className="bg-brand-yellow text-brand-blue-dark text-sm font-bold px-5 py-2 rounded-full shadow-md hover:bg-yellow-400 transition-colors uppercase"
            >
              Join Now
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full md:hidden bg-brand-blue-dark border-t border-white/10 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 text-sm font-semibold uppercase tracking-wider">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`block px-3 py-4 rounded-md w-full text-left transition-colors ${
                  currentView === item.view
                    ? 'text-brand-yellow bg-white/5'
                    : 'text-gray-300 hover:text-brand-yellow hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => handleNavClick('pricing')}
              className="mt-4 w-full bg-brand-yellow text-brand-blue-dark hover:bg-yellow-400 px-6 py-3 rounded-full font-bold transition-colors uppercase shadow-md"
            >
              Join Now
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
