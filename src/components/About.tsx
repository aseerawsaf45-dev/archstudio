"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pin text while scrolling
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=100%",
          pin: textRef.current,
          pinSpacing: false,
          scrub: true,
        },
        opacity: 0,
        y: -50,
      });

      // Animate philosophy blocks
      gsap.from(".phil-block", {
        scrollTrigger: {
          trigger: blocksRef.current,
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const philosophies = [
    { num: "01", title: "Minimalism", desc: "Stripping away the unnecessary to reveal the essential structure and light." },
    { num: "02", title: "Integration", desc: "Blurring the boundaries between interior spaces and the natural environment." },
    { num: "03", title: "Innovation", desc: "Utilizing advanced materials and sustainable technologies for future living." },
  ];

  return (
    <section id="philosophy" ref={sectionRef} className="relative min-h-[150vh] bg-midnight pt-32 px-6 md:px-12">
      <div className="container mx-auto">
        <h2 
          ref={textRef}
          className="font-space-grotesk text-4xl md:text-6xl lg:text-8xl text-white max-w-5xl leading-tight font-light mix-blend-difference z-20 relative"
        >
          &quot;We design spaces that shape human experience.&quot;
        </h2>

        <div className="mt-32 md:mt-64 relative z-10 flex flex-col md:flex-row gap-12 justify-end" ref={blocksRef}>
          <div className="w-full md:w-1/2 relative h-[600px] rounded-sm overflow-hidden clip-diagonal">
            <Image 
              src="/images/blueprint_bg.png"
              alt="Blueprint"
              fill
              className="object-cover opacity-30 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-arch-blue/20"></div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col justify-center gap-12">
            <h3 className="text-electric-blue uppercase tracking-[0.3em] font-semibold text-sm">Our Philosophy</h3>
            
            {philosophies.map((phil) => (
              <div key={phil.num} className="phil-block border-l border-steel/30 pl-8 relative group">
                <div className="absolute left-0 top-0 w-[2px] h-0 bg-electric-blue transition-all duration-500 group-hover:h-full"></div>
                <span className="text-steel font-space-grotesk text-xl">{phil.num}</span>
                <h4 className="text-white text-2xl font-semibold mt-2 mb-3 font-space-grotesk tracking-wide uppercase">{phil.title}</h4>
                <p className="text-concrete font-light leading-relaxed max-w-md">{phil.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
