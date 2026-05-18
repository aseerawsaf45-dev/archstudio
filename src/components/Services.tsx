"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Building2, Home, TreePine, Map, Cuboid, HardHat } from "lucide-react";

const services = [
  { id: "01", title: "Architecture", icon: Building2 },
  { id: "02", title: "Interior Design", icon: Home },
  { id: "03", title: "Landscape", icon: TreePine },
  { id: "04", title: "Master Planning", icon: Map },
  { id: "05", title: "Visualization", icon: Cuboid },
  { id: "06", title: "Consultancy", icon: HardHat },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="bg-midnight py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(93,120,150,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(93,120,150,0.05)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

      <div className="container mx-auto relative z-10">
        <h2 className="font-space-grotesk text-4xl md:text-5xl text-white uppercase tracking-tighter mb-16 text-center">
          Our <span className="text-electric-blue">Expertise</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                ref={(el) => { cardsRef.current[idx] = el; }}
                className="group relative bg-arch-blue/50 border border-steel/20 p-8 h-64 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-500 overflow-hidden"
              >
                {/* Hover Glow Effect */}
                <div className="absolute -inset-px bg-gradient-to-br from-electric-blue/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm pointer-events-none"></div>
                
                <div className="relative z-10 flex justify-between items-start">
                  <Icon className="w-10 h-10 text-steel group-hover:text-electric-blue transition-colors duration-300" strokeWidth={1} />
                  <span className="text-steel font-space-grotesk">{service.id}</span>
                </div>
                
                <div className="relative z-10">
                  <div className="w-0 h-[2px] bg-electric-blue mb-4 group-hover:w-12 transition-all duration-500"></div>
                  <h3 className="font-space-grotesk text-2xl text-white uppercase tracking-wider">
                    {service.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
