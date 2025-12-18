import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { TechStack } from "@/components/sections/TechStack";
import { Architecture } from "@/components/sections/Architecture";
import { Performance } from "@/components/sections/Performance";
import { CTA } from "@/components/sections/CTA";
import { ArrowRight } from "lucide-react";

export default function Technology() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/20 via-background to-background z-0" />
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
                </span>
                Technology Stack
              </div>
              
              <h1 className="text-6xl md:text-7xl font-display font-bold leading-tight mb-6">
                Built for the <br />
                <span className="text-gradient-primary">modern web</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                Explore the cutting-edge technologies and architecture decisions that power Nexus. 
                From edge computing to real-time data processing, we've engineered every layer for performance and reliability.
              </p>

              <a 
                href="#tech-stack"
                className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 transition-colors"
              >
                Explore Our Stack <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        <TechStack />
        <Architecture />
        <Performance />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
