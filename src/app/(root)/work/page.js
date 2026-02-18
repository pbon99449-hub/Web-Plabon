"use client";
import React, { useEffect } from 'react';

const projects = [
  {
    id: 1,
    title: "E-Commerce Revolution",
    category: "Full Stack Development",
    image: "/image/laptop.png",
    link: "#"
  },
  {
    id: 2,
    title: "Premium Real Estate",
    category: "UI/UX Design",
    image: "/image/black.jpg",
    link: "#"
  },
  {
    id: 3,
    title: "Crypto Dashboard",
    category: "React App",
    image: "/image/ccc.png",
    link: "#"
  },
  {
    id: 4,
    title: "Fitness Tracker",
    category: "Mobile App",
    image: "/image/fff.png",
    link: "#"
  }
];

const Work = () => {

  // ✅ Scroll Reveal
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.2 }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#0a0a0a] py-20 px-8 md:px-20 min-h-screen">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-20 reveal">
        <h2 className="text-red-600 font-bold tracking-[0.4em] uppercase text-sm mb-4">
          Portfolio
        </h2>

        <h1 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter">
          Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">Works</span>
        </h1>

        <div className="h-[2px] w-32 bg-red-600 mt-6"></div>
      </div>

      {/* Projects */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">

        {projects.map((project) => (
          <div key={project.id} className="group relative cursor-pointer reveal">

            {/* Image */}
            <div className="relative overflow-hidden bg-zinc-900 aspect-[16/10] border border-white/5">

              <div className="absolute inset-0 bg-red-600/0 group-hover:bg-red-600/40 transition-all duration-500 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <span className="text-white font-black uppercase tracking-widest text-sm border-2 border-white px-6 py-2">
                  View Case Study
                </span>
              </div>

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>

            {/* Info */}
            <div className="mt-6 flex justify-between items-start">
              <div>
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter group-hover:text-red-600 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-xs uppercase tracking-widest mt-2">
                  {project.category}
                </p>
              </div>

              <div className="text-red-600 font-black text-2xl group-hover:translate-x-2 transition-transform">
                →
              </div>
            </div>

          </div>
        ))}

      </div>

      {/* CTA */}
      <div className="mt-32 text-center border-t border-white/5 pt-20 reveal">
        <h3 className="text-gray-400 uppercase tracking-[0.2em] text-sm mb-6">
          Have a project in mind?
        </h3>

        <button className="text-4xl md:text-6xl font-black text-white hover:text-red-600 transition-all italic uppercase underline decoration-red-600 underline-offset-8">
          Let's Talk
        </button>
      </div>

      {/* ✅ Global Reveal CSS */}
      <style jsx global>{`
        .reveal {
          opacity: 0;
          transform: translateY(80px);
          transition: all 0.9s ease;
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

    </section>
  );
};

export default Work;
