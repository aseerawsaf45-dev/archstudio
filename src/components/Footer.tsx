"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <footer id="contact" className="bg-midnight relative pt-32 pb-12 px-6 md:px-12 border-t border-steel/20 overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(45,127,249,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(45,127,249,0.03)_1px,transparent_1px)] bg-[size:50px_50px] opacity-50"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 mb-32">
          <div>
            <h2 className="font-space-grotesk text-5xl md:text-7xl text-white uppercase tracking-tighter mb-8 max-w-lg">
              Let&apos;s build the <span className="text-electric-blue">future.</span>
            </h2>
            <p className="text-concrete font-light max-w-md text-lg">
              Every structure begins with a question about how people live, feel, and connect. Reach out to start the conversation.
            </p>
          </div>
          
          <div className="flex flex-col justify-end">
            <h3 className="text-steel uppercase tracking-[0.2em] text-sm mb-4">Newsletter</h3>
            <form className="relative group" onSubmit={handleSubmit}>
              <input 
                type="email" 
                placeholder="YOUR EMAIL ADDRESS" 
                required
                className="w-full bg-transparent border-b border-steel/40 pb-4 text-white placeholder-steel/50 focus:outline-none focus:border-electric-blue transition-colors font-space-grotesk uppercase tracking-wider"
              />
              <button type="submit" className="absolute right-0 top-0 text-white group-hover:text-electric-blue transition-colors pb-4">
                <ArrowRight />
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pt-12 border-t border-steel/20 text-sm">
          <div>
            <h1 className="font-space-grotesk text-2xl font-bold tracking-tighter text-white uppercase mb-6">
              Arch<span className="text-electric-blue">Studio</span>
            </h1>
            <p className="text-steel">© 2026 ArchStudio. All rights reserved.</p>
          </div>
          
          <div className="flex flex-col gap-4 text-concrete">
            <h4 className="text-white font-semibold uppercase tracking-widest mb-2 font-space-grotesk">Studio</h4>
            <p>123 Innovation Drive<br/>Neo District, NY 10001</p>
            <p>hello@archstudio.com</p>
            <p>+1 (555) 019-2834</p>
          </div>

          <div className="flex flex-col gap-4 text-concrete">
            <h4 className="text-white font-semibold uppercase tracking-widest mb-2 font-space-grotesk">Socials</h4>
            <Link href="#" className="hover:text-electric-blue transition-colors">Instagram</Link>
            <Link href="#" className="hover:text-electric-blue transition-colors">LinkedIn</Link>
            <Link href="#" className="hover:text-electric-blue transition-colors">Twitter</Link>
            <Link href="#" className="hover:text-electric-blue transition-colors">Behance</Link>
          </div>

          <div className="flex flex-col gap-4 text-concrete">
            <h4 className="text-white font-semibold uppercase tracking-widest mb-2 font-space-grotesk">Legal</h4>
            <Link href="#" className="hover:text-electric-blue transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-electric-blue transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
