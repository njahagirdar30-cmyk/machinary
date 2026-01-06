import React, { useState } from 'react';
import { FaHome, FaIndustry, FaInfoCircle, FaPhone, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', icon: <FaHome /> },
    { name: 'Products', href: '#products', icon: <FaIndustry /> },
    { name: 'About', href: '#about', icon: <FaInfoCircle /> },
    { name: 'Contact', href: '#contact', icon: <FaPhone /> },
  ];

  return (
    <nav className="fixed w-full z-50 bg-[#121212]/95 border-b border-[#FFD700]/30 backdrop-blur-sm shadow-[0_0_20px_rgba(255,215,0,0.15)] transition-all duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] via-[#FDB931] to-[#FFD700] text-2xl font-bold tracking-[3px] uppercase drop-shadow-[0_0_10px_rgba(255,215,0,0.5)] animate-pulse">Machinery</h1>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="relative flex items-center gap-2 text-gray-300 hover:text-[#FFD700] px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 uppercase tracking-wider group overflow-hidden"
                >
                  <span className="text-[#FFD700] group-hover:scale-110 transition-transform">{link.icon}</span>
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#FFD700] to-[#FDB931] transition-all duration-300 group-hover:w-full shadow-[0_0_10px_#FFD700]"></span>
                </a>
              ))}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-[#FFD700] hover:text-white hover:bg-[#1E1E1E] focus:outline-none"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-[#1E1E1E] border-b border-[#FFD700]/30">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="flex items-center gap-3 text-gray-300 hover:text-[#FFD700] block px-3 py-4 rounded-md text-base font-medium border-l-4 border-transparent hover:border-[#FFD700] bg-[#121212] mb-2 transition-all"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-[#FFD700] text-lg">{link.icon}</span>
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;