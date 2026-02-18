"use client";
import Image from "next/image";
import React, { useEffect } from "react";
import vvimg from "../../../public/image/vv.png";
import ppimg from "../../../public/image/pp.png";

const page = () => {

  // ✅ Scroll Reveal Effect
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
    <div className="bg-[#0a0a0a] text-white min-h-screen">

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-40 px-5 relative overflow-hidden reveal">
        
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] -z-10"></div>

        <h2 className="text-red-600 font-bold mb-4 tracking-[0.4em] uppercase text-sm animate-pulse">
          Available for Freelance
        </h2>

        <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight italic tracking-tighter">
          CRAFTING <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-white">
            DIGITAL ART
          </span>
        </h1>

        <button className="relative group overflow-hidden bg-red-600 px-12 py-5 font-black uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 border border-red-600">
          <span className="relative z-10 transition-colors duration-300 group-hover:text-black">
            Get in Touch
          </span>
          <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      </section>

      {/* Projects */}
      <section className="py-20 px-8 md:px-20 max-w-7xl mx-auto">
        
        <div className="flex justify-between items-end mb-20 border-b border-white/5 pb-6 reveal">
          <div>
            <h3 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter">
              Selected <span className="text-red-600">Work</span>
            </h3>
            <div className="h-1.5 w-24 bg-red-600 mt-4"></div>
          </div>
          <p className="text-gray-500 hidden md:block font-mono tracking-widest uppercase">
            02 / 2026
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">

          {/* Card 1 */}
          <div className="group cursor-pointer reveal">
            <div className="relative overflow-hidden aspect-video bg-zinc-900 border border-white/10 group-hover:border-red-600/50 transition-all duration-500">

              <div className="absolute inset-0 bg-black/40 group-hover:bg-red-600/10 transition-all duration-500 z-10"></div>

              <Image
                src={vvimg}
                alt="Project 1"
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />

              <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                <span className="bg-red-600 text-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                  React / UI Design
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-8">
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tighter group-hover:text-red-600 transition-colors duration-300">
                  Luxury Real Estate App
                </h4>
                <p className="text-gray-500 text-sm mt-2 uppercase tracking-widest">
                  Modern UI for high-end properties.
                </p>
              </div>
              <span className="text-red-600 text-3xl group-hover:translate-x-3 transition-transform duration-300">
                →
              </span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="group cursor-pointer reveal">
            <div className="relative overflow-hidden aspect-video bg-zinc-900 border border-white/10 group-hover:border-red-600/50 transition-all duration-500">

              <div className="absolute inset-0 bg-black/40 group-hover:bg-red-600/10 transition-all duration-500 z-10"></div>

              <Image
                src={ppimg}
                alt="Project 2"
                className="object-cover w-full h-full grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
              />

              <div className="absolute bottom-6 left-6 z-20 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                <span className="bg-red-600 text-white px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                  E-commerce Store
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center mt-8">
              <div>
                <h4 className="text-2xl font-black uppercase tracking-tighter group-hover:text-red-600 transition-colors duration-300">
                  Fashion Brand Store
                </h4>
                <p className="text-gray-500 text-sm mt-2 uppercase tracking-widest">
                  A minimal store for premium clothing.
                </p>
              </div>
              <span className="text-red-600 text-3xl group-hover:translate-x-3 transition-transform duration-300">
                →
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* Contact */}
      <section className="py-48 px-8 md:px-20 text-center relative overflow-hidden reveal">

        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-red-600 to-transparent absolute top-0 left-0"></div>

        <h2 className="text-7xl md:text-[12rem] font-black uppercase tracking-[0.1em] text-white/[0.03] absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 italic">
          PLABON
        </h2>

        <div className="relative z-10">
          <p className="text-red-600 font-black tracking-[0.6em] uppercase mb-6 text-xs">
            Start a conversation
          </p>

          <a
            href="mailto:pbon99449@gmail.com"
            className="text-2xl md:text-6xl font-black hover:text-red-600 transition-all duration-500 border-b-2 border-white/10 hover:border-red-600 pb-4 italic tracking-tighter"
          >
            pbon99449@gmail.com
          </a>
        </div>
      </section>

      {/* ✅ Reveal CSS */}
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

    </div>
  );
};

export default page;
