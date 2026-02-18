"use client";
import Link from 'next/link';
import React, { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    // 'h-auto' এবং 'transition-all' ব্যবহার করা হয়েছে যাতে ন্যাভবার বড় হতে পারে
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out border-b border-white/5 bg-[#0a0a0a]/90 backdrop-blur-md ${isOpen ? 'h-screen md:h-auto' : 'h-[80px]'}`}>
      
      <div className="flex justify-between items-center py-6 px-8 md:px-20">
        {/* Logo */}
        <div className="text-white text-2xl md:text-3xl font-black tracking-tighter italic cursor-pointer relative z-[110]">
          PLABON<span className="text-red-600">.</span>
        </div>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex space-x-10 text-[11px] uppercase tracking-[0.2em] font-medium text-gray-400">
          {['Home', 'Work', 'About', 'Contact'].map((item) => (
            <li key={item} className="hover:text-red-600 cursor-pointer transition-all duration-300 relative group">
              <Link href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}>{item}</Link>
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>

        {/* Hamburger Icon */}
        <div className="md:hidden text-red-600 z-[110] cursor-pointer" onClick={toggleMenu}>
          <div className="w-8 h-6 flex flex-col justify-between items-end relative">
            <span className={`h-[2px] bg-red-600 transition-all duration-300 ${isOpen ? 'w-8 rotate-45 translate-y-[11px]' : 'w-8'}`}></span>
            <span className={`h-[2px] bg-red-600 transition-all duration-300 ${isOpen ? 'opacity-0' : 'w-6'}`}></span>
            <span className={`h-[2px] bg-red-600 transition-all duration-300 ${isOpen ? 'w-8 -rotate-45 -translate-y-[11px]' : 'w-4'}`}></span>
          </div>
        </div>
      </div>

      {/* Expandable Mobile Menu Content */}
      <div 
        className={`md:hidden flex flex-col px-8 overflow-hidden transition-all duration-500 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col space-y-6 mt-10">
          {['Home', 'Work', 'About', 'Contact'].map((item, index) => (
            <li 
              key={item} 
              className={`transform transition-all duration-500 ${isOpen ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'}`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setIsOpen(false)}
            >
              <Link 
                href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                className="text-4xl font-bold text-white hover:text-red-600 transition-colors duration-300 italic"
              >
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Bottom Contact Section inside the expanded navbar */}
        <div className={`mt-20 mb-10 transition-all duration-1000 delay-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
           <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">Get in touch</p>
           <a href="mailto:hello@plabon.com" className="text-white text-xl font-bold hover:text-red-600 transition-colors">
             hello@plabon.com
           </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;