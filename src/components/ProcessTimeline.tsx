"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const steps = [
  { id: "01", title: "Research", desc: "Site analysis and contextual understanding." },
  { id: "02", title: "Concept", desc: "Initial form finding and spatial planning." },
  { id: "03", title: "Visualization", desc: "Creating immersive 3D representations." },
  { id: "04", title: "Development", desc: "Technical detailing and engineering." },
  { id: "05", title: "Construction", desc: "Site execution and material assembly." },
  { id: "06", title: "Completion", desc: "Final handover and occupancy." },
];

export default function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const totalScroll = container.scrollWidth - window.innerWidth;

      gsap.to(container, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalScroll}`,
        },
      });
      
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={sectionRef} className="bg-arch-blue h-screen flex flex-col justify-center overflow-hidden relative">
      <div className="absolute top-32 left-12 md:left-24 z-10">
        <h2 className="font-space-grotesk text-4xl md:text-5xl text-white uppercase tracking-tighter">
          Studio <span className="text-electric-blue">Process</span>
        </h2>
        <p className="text-steel mt-2 tracking-widest uppercase text-sm">Our Methodology</p>
      </div>

      <div ref={scrollContainerRef} className="flex items-center gap-32 px-12 md:px-32 w-max mt-20">
        {steps.map((step, idx) => (
          <div key={step.id} className="relative w-80 group flex-shrink-0">
            {/* Connecting Line */}
            {idx !== steps.length - 1 && (
              <div className="absolute top-6 left-12 w-[calc(100%+8rem)] h-[1px] bg-steel/20 -z-10">
                <div className="h-full bg-electric-blue w-0 group-hover:w-full transition-all duration-700 ease-in-out"></div>
              </div>
            )}
            
            <div className="w-12 h-12 rounded-full border border-steel/40 flex items-center justify-center bg-midnight mb-8 group-hover:border-electric-blue group-hover:shadow-[0_0_15px_rgba(45,127,249,0.5)] transition-all duration-300">
              <div className="w-2 h-2 rounded-full bg-electric-blue group-hover:scale-150 transition-transform"></div>
            </div>
            
            <span className="text-electric-blue font-space-grotesk text-xl">{step.id}</span>
            <h3 className="font-space-grotesk text-3xl text-white uppercase mt-2 mb-4 group-hover:text-glow transition-all">
              {step.title}
            </h3>
            <p className="text-concrete font-light">{step.desc}</p>
          </div>
        ))}
      </div>
      
      {/* Background blueprint elements */}
      <div className="absolute bottom-0 left-0 w-full h-1/3 bg-[url('/images/blueprint_bg.png')] bg-cover bg-bottom opacity-5 mix-blend-screen pointer-events-none"></div>
    </section>
  );
}
