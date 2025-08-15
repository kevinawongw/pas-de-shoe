import React from 'react';
import { User, Menu, X } from 'lucide-react';

const Header = ({ isMenuOpen, setIsMenuOpen }) => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-rose-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-rose-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">P</span>
            </div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              Pas de Shoe
            </h1>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Tools</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">Guide</a>
            <a href="#" className="text-gray-700 hover:text-rose-600 transition-colors">About</a>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-rose-600 transition-colors">
              <User className="w-5 h-5" />
            </button>
            <button 
              className="md:hidden text-gray-600 hover:text-rose-600 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-rose-100">
          <div className="px-4 py-2 space-y-1">
            <a href="#" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors">Tools</a>
            <a href="#" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors">Guide</a>
            <a href="#" className="block px-3 py-2 text-gray-700 hover:text-rose-600 transition-colors">About</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;