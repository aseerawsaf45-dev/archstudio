"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "Oasis Residence",
    category: "Residential",
    location: "Stockholm, SE",
    year: "2025",
    image: "/images/villa_project.png",
    concept: "A minimalist haven merging glass boundaries with forest landscapes.",
  },
  {
    id: "02",
    title: "Aura Tower",
    category: "Commercial",
    location: "Tokyo, JP",
    year: "2024",
    image: "/images/commercial_project.png",
    concept: "Sustainable skyscraper with glowing accents and bio-integrated design.",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (!card) return;
        
        // Staggered reveal for cards
        gsap.from(card, {
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
          y: 100,
          opacity: 0,
          duration: 1.2,
          ease: "power4.out",
        });

        // Image parallax effect inside card
        const img = card.querySelector(".project-img");
        if (img) {
          gsap.to(img, {
            scrollTrigger: {
              trigger: card,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
            y: "15%",
            scale: 1.05,
            ease: "none",
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="bg-arch-blue py-32 px-6 md:px-12 relative">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-20 border-b border-steel/30 pb-10">
          <h2 className="font-space-grotesk text-4xl md:text-6xl text-white uppercase tracking-tighter">
            Selected <span className="text-electric-blue">Works</span>
          </h2>
          <Link href="#projects" className="hidden md:flex items-center gap-2 text-concrete hover:text-electric-blue transition-colors uppercase tracking-[0.2em] text-sm font-semibold group">
            View All Projects
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>
        </div>

        <div className="flex flex-col gap-32">
          {projects.map((project, idx) => (
            <div 
              key={project.id} 
              ref={(el) => { cardsRef.current[idx] = el; }}
              className="relative group cursor-pointer"
            >
              <div className="relative w-full h-[50vh] md:h-[80vh] overflow-hidden clip-diagonal rounded-sm">
                <div className="absolute inset-0 bg-electric-blue/0 group-hover:bg-electric-blue/10 transition-colors duration-500 z-10 pointer-events-none mix-blend-screen shadow-[inset_0_0_50px_rgba(45,127,249,0)] group-hover:shadow-[inset_0_0_100px_rgba(45,127,249,0.3)]"></div>
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="project-img object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                <div className="md:col-span-1">
                  <span className="text-steel font-space-grotesk text-xl">{project.id}</span>
                </div>
                <div className="md:col-span-5">
                  <h3 className="font-space-grotesk text-3xl md:text-5xl text-white uppercase tracking-wide group-hover:text-glow transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="text-electric-blue mt-2 uppercase tracking-[0.2em] text-sm">{project.category}</p>
                </div>
                <div className="md:col-span-3">
                  <p className="text-concrete font-light">{project.concept}</p>
                </div>
                <div className="md:col-span-3 flex flex-col md:items-end gap-2 text-steel text-sm uppercase tracking-wider">
                  <span>{project.location}</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
