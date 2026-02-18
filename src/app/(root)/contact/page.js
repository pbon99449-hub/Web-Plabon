"use client";
import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // এখানে আপনি চাইলে আপনার মেসেজ পাঠানোর লজিক যোগ করতে পারেন
    setShowPopup(true);
    
    // ৫ সেকেন্ড পর পপআপ অটো চলে যাবে (অপশনাল)
    setTimeout(() => setShowPopup(false), 5000);
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen text-white py-20 px-8 md:px-20 overflow-x-hidden relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-20" data-aos="fade-up">
          <h2 className="text-red-600 font-bold tracking-[0.4em] uppercase text-sm mb-4 italic">03. Get In Touch</h2>
          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic">
            LET'S <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">TALK.</span>
          </h1>
          <div className="h-[2px] w-40 bg-red-600 mt-6"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-20">
          {/* Left Side: Contact Info */}
          <div className="space-y-12">
            <div data-aos="fade-right" data-aos-delay="100">
              <h3 className="text-red-600 font-bold uppercase tracking-widest text-xs mb-4">Email Me</h3>
              <a href="mailto:pbon99449@gmail.com" className="text-3xl md:text-4xl font-bold hover:text-red-600 transition-colors duration-300 break-all">
               pbon99449@gmail.com 
              </a>
            </div>
            {/* ... বাকি ইনফো আগের মতোই ... */}
            <div data-aos="fade-right" data-aos-delay="300">
              <h3 className="text-red-600 font-bold uppercase tracking-widest text-xs mb-4">Location</h3>
              <p className="text-2xl font-medium text-gray-300">Barishal, Bangladesh</p>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-zinc-900/50 p-8 md:p-12 border border-white/5 relative" data-aos="zoom-in-left">
            <div className="absolute top-0 right-0 w-1 h-16 bg-red-600"></div>
            <div className="absolute top-0 right-0 w-16 h-1 bg-red-600"></div>
            
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 group-focus-within:text-red-600 transition-colors">Your Name</label>
                <input required type="text" placeholder="John Doe" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-700" />
              </div>

              <div className="group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 group-focus-within:text-red-600 transition-colors">Email Address</label>
                <input required type="email" placeholder="john@example.com" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-700" />
              </div>

              <div className="group">
                <label className="block text-[10px] uppercase tracking-[0.2em] text-gray-500 mb-2 group-focus-within:text-red-600 transition-colors">Message</label>
                <textarea required rows="4" placeholder="Tell me about your project..." className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-red-600 transition-colors placeholder:text-zinc-700 resize-none"></textarea>
              </div>

              <button type="submit" className="w-full bg-red-600 hover:bg-white hover:text-black text-white font-black uppercase tracking-[0.2em] py-5 transition-all duration-500 mt-4 group flex items-center justify-center gap-2">
                Send Message
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ✅ Success Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowPopup(false)}
          ></div>
          
          {/* Popup Box */}
          <div 
            className="bg-zinc-900 border border-red-600/50 p-8 md:p-12 max-w-sm w-full relative z-10 text-center shadow-[0_0_50px_rgba(220,38,38,0.2)]"
            data-aos="zoom-in"
            data-aos-duration="300"
          >
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(220,38,38,0.5)]">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-black uppercase italic mb-2">Success!</h3>
            <p className="text-gray-400 mb-8">Your message has been sent successfully. I'll get back to you soon!</p>
            <button 
              onClick={() => setShowPopup(false)}
              className="w-full bg-white text-black font-bold py-3 uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;