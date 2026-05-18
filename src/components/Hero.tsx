"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image scale effect on scroll
      gsap.to(imageRef.current, {
        scale: 1.15,
        y: "10%",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Initial reveal animation
      const tl = gsap.timeline();
      
      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.5,
      })
      .from(textRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
      }, "-=1")
      .from(buttonsRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, "-=0.8");

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen overflow-hidden bg-midnight">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          ref={imageRef}
          src="/images/hero_bg.png"
          alt="Cinematic Modern Architecture"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-arch-blue/60 via-arch-blue/40 to-midnight"></div>
        {/* Animated Blueprint overlay */}
        <div className="absolute inset-0 opacity-10 mix-blend-screen bg-[url('/images/blueprint_bg.png')] bg-cover bg-center"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 md:px-12 pt-20">
        <h1 
          ref={titleRef}
          className="font-space-grotesk text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold uppercase tracking-tighter text-white mb-6 max-w-6xl leading-[0.9]"
        >
          Designing <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-white text-glow">
            Future Spaces
          </span>
        </h1>
        
        <p 
          ref={textRef}
          className="text-lg md:text-xl lg:text-2xl text-concrete font-light max-w-2xl mb-12"
        >
          Architecture shaped through light, structure, and timeless modernism.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6">
          <Link href="#projects" className="px-8 py-4 bg-electric-blue text-white rounded-full uppercase tracking-widest font-semibold hover:bg-white hover:text-arch-blue transition-all duration-300 transform hover:scale-105 shadow-[0_0_20px_rgba(45,127,249,0.4)] inline-block text-center">
            Explore Projects
          </Link>
          <Link href="#contact" className="px-8 py-4 glass-panel text-white rounded-full uppercase tracking-widest font-semibold hover:bg-white/10 transition-all duration-300 border border-white/20 inline-block text-center">
            Start a Consultation
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <span className="text-xs uppercase tracking-[0.3em] text-steel">Scroll</span>
        <div className="w-[1px] h-16 bg-steel/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-electric-blue animate-pulse origin-top"></div>
        </div>
      </div>
    </section>
  );
}
