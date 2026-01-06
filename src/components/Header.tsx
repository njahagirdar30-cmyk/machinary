import { Factory, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-electric-900/95 backdrop-blur-md border-b border-neon-500/20 shadow-2xl">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <Factory className="w-8 h-8 text-neon-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]" />
            <span className="text-2xl font-bold bg-gradient-to-r from-neon-400 via-cyber-400 to-neon-500 bg-clip-text text-transparent drop-shadow-lg">
              MachineTech
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-electric-200 hover:text-neon-400 transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
              Home
            </a>
            <a href="#industries" className="text-electric-200 hover:text-neon-400 transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
              Industries
            </a>
            <a href="#machinery" className="text-electric-200 hover:text-neon-400 transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
              Machinery
            </a>
            <a href="#about" className="text-electric-200 hover:text-neon-400 transition-all duration-300 font-medium hover:drop-shadow-[0_0_8px_rgba(56,189,248,0.6)]">
              About Us
            </a>
            <button className="px-6 py-2 bg-gradient-to-r from-cyber-600 to-neon-600 text-white rounded-full hover:shadow-[0_0_20px_rgba(217,70,239,0.5)] transition-all duration-300 font-medium hover:scale-105 border border-cyber-500/30">
              Contact Us
            </button>
          </div>

          <button
            className="md:hidden text-electric-200 hover:text-neon-400 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3 bg-electric-800/50 rounded-lg p-4 backdrop-blur-sm">
            <a href="#home" className="block text-electric-200 hover:text-neon-400 transition-colors font-medium">
              Home
            </a>
            <a href="#industries" className="block text-electric-200 hover:text-neon-400 transition-colors font-medium">
              Industries
            </a>
            <a href="#machinery" className="block text-electric-200 hover:text-neon-400 transition-colors font-medium">
              Machinery
            </a>
            <Link to="/products" className="block text-electric-200 hover:text-neon-400 transition-colors font-medium">
              Products
            </Link>
            <a href="#about" className="block text-electric-200 hover:text-neon-400 transition-colors font-medium">
              About Us
            </a>
            <button className="w-full px-6 py-2 bg-gradient-to-r from-cyber-600 to-neon-600 text-white rounded-full hover:shadow-lg transition-all duration-300 font-medium">
              Contact Us
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
