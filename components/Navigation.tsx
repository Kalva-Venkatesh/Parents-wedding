import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, Film, Heart, Info, Image as ImageIcon } from 'lucide-react';

const Navigation: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Videos', path: '/rituals', icon: Film }, // Keeping path as /rituals to avoid route churn, mapped to Videos
    { name: 'Gallery', path: '/gallery', icon: ImageIcon },
    { name: 'Favourites', path: '/favorites', icon: Heart },
    { name: 'About', path: '/about', icon: Info },
  ];

  return (
    <>
      {/* Desktop Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-wedding-red shadow-lg border-b-4 border-wedding-gold hidden md:block">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full border-2 border-wedding-gold flex items-center justify-center bg-wedding-maroon text-wedding-gold font-serif font-bold">V</div>
             <span className="text-2xl font-serif font-bold text-white tracking-wide">Vivaha</span>
          </div>
          
          <nav className="flex space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? 'text-wedding-gold scale-105'
                      : 'text-wedding-sand hover:text-white'
                  }`
                }
              >
                <item.icon size={18} />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-wedding-gold shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:hidden pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={`flex flex-col items-center justify-center w-full h-full transition-colors duration-300 ${
                  isActive ? 'text-wedding-red' : 'text-gray-400'
                }`}
              >
                <div className={`p-1.5 rounded-full transition-all duration-300 ${isActive ? 'bg-red-50 -translate-y-1' : ''}`}>
                  <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                </div>
                <span className="text-[10px] font-medium mt-0.5">{item.name}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default Navigation;