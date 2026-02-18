"use client";
import React, { useEffect } from "react";
import plabonimage from "../../../../public/image/plabon.png";
import Image from "next/image";

const About = () => {

  const skills = ["React.js", "JavaScript", "Tailwind CSS", "Next.js", "HTML5", "CSS3"];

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
    <div className="bg-[#0a0a0a] min-h-screen text-white py-20 px-8 md:px-20">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-20 reveal">
          <h2 className="text-red-600 font-bold tracking-[0.4em] uppercase text-sm mb-4 italic">
            01. Who I Am
          </h2>

          <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter italic">
            ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">PLABON.</span>
          </h1>

          <div className="h-[2px] w-40 bg-red-600 mt-6"></div>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Image */}
          <div className="relative group reveal">
            <div className="absolute -inset-4 border-2 border-red-600/30 group-hover:border-red-600 transition-all duration-500"></div>

            <div className="relative bg-zinc-900 aspect-[4/5] overflow-hidden">
              <Image src={plabonimage} alt="Plabon" className="object-cover w-full h-full" />
            </div>

            <div className="absolute -bottom-6 -right-6 bg-red-600 p-8 hidden md:block">
              <span className="text-4xl font-black block">02+</span>
              <span className="text-[10px] uppercase tracking-widest font-bold">
                Years of Experience
              </span>
            </div>
          </div>

          {/* Text */}
          <div className="space-y-8 reveal">
            <h3 className="text-3xl font-bold italic uppercase tracking-tight">
              I am a <span className="text-red-600">Front-end Developer</span> based in Bangladesh, focused on crafting high-performance digital products.
            </h3>

            <p className="text-gray-400 leading-relaxed text-lg">
              "I believe a website is more than just code; it's a brand's digital identity. For the past 2 years, I've been crafting user-friendly interfaces using React and modern web technologies. My goal is to provide business solutions through clean code and premium design."
            </p>

            {/* Skills */}
            <div className="pt-10 reveal">
              <h4 className="text-sm font-bold uppercase tracking-[0.2em] text-red-600 mb-6 italic underline decoration-white/20 underline-offset-8">
                My Expertise
              </h4>

              <div className="flex flex-wrap gap-4">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-6 py-2 border border-white/10 hover:border-red-600 hover:text-red-600 transition-all duration-300 text-xs font-bold uppercase tracking-widest bg-zinc-900"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Vision */}
        <div className="mt-40 p-12 border border-white/5 bg-gradient-to-br from-zinc-900 to-black relative overflow-hidden reveal">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-3xl"></div>

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h4 className="text-red-600 text-6xl font-black opacity-10 absolute -top-10 left-0 w-full select-none">
              VISION
            </h4>

            <p className="text-2xl italic font-medium leading-relaxed">
              "Design is not just what it looks like and feels like. Design is how it works."
            </p>
          </div>
        </div>

      </div>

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

export default About;
