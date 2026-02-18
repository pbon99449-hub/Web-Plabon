import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 px-8 md:px-20 py-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        
        {/* Copyright */}
        <div className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
          © {currentYear} <span className="text-white font-bold">Plabon</span> — All Rights Reserved.
        </div>

        {/* Social Links */}
        <div className="flex space-x-8 text-[11px] uppercase tracking-widest font-bold">
          <a href="#" className="text-gray-400 hover:text-red-600 transition-colors duration-300 italic">Github</a>
          <a href="#" className="text-gray-400 hover:text-red-600 transition-colors duration-300 italic">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-red-600 transition-colors duration-300 italic">Twitter</a>
          <a href="#" className="text-gray-400 hover:text-red-600 transition-colors duration-300 italic">Dribbble</a>
        </div>

        {/* Branding */}
        <div className="text-gray-600 text-[10px] tracking-tighter">
          Built with <span className="text-red-600">❤</span> using React
        </div>

      </div>
    </footer>
  );
};

export default Footer;