import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Database, Code2, Cloud, Shield, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const architectureLayers = [
  {
    icon: Code2,
    title: "Client Layer",
    description: "React-powered frontend with instant interactivity, built for modern browsers and delivered via global CDN."
  },
  {
    icon: Cloud,
    title: "API Layer",
    description: "Serverless functions and microservices running on distributed edge networks with zero cold starts."
  },
  {
    icon: Database,
    title: "Data Layer",
    description: "PostgreSQL with real-time replication, automatic backups, and multi-region failover capabilities."
  },
  {
    icon: Shield,
    title: "Security Layer",
    description: "End-to-end encryption, SOC2 Type II compliance, and continuous threat detection monitoring."
  }
];

export function Architecture() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + architectureLayers.length) % architectureLayers.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % architectureLayers.length);
  };

  // Show 2 items at a time on desktop, 1 on mobile
  const visibleCount = 2;
  const visibleItems = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleItems.push(architectureLayers[(currentIndex + i) % architectureLayers.length]);
  }

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Enterprise-grade <span className="text-gradient-primary">architecture</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            A layered approach to reliability, performance, and security at every level of our platform.
          </p>
        </div>

        <div className="relative">
          {/* Carousel */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {visibleItems.map((layer, idx) => (
              <motion.div
                key={`${currentIndex}-${idx}`}
                initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                transition={{ delay: idx * 0.15 }}
              >
                <Card className="glass-card border-0 group hover:bg-white/5 transition-colors h-full">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <layer.icon className="h-6 w-6 text-secondary" />
                      </div>
                      <div className="text-xs font-bold text-primary opacity-50">
                        LAYER {(currentIndex + idx) % architectureLayers.length + 1}
                      </div>
                    </div>
                    <CardTitle className="font-display">{layer.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{layer.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              className="h-10 w-10 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary hover:bg-secondary/20 transition-all hover:scale-110"
              aria-label="Previous layers"
              data-testid="button-prev-architecture"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {architectureLayers.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex ? "bg-secondary w-8" : "bg-secondary/30 w-2 hover:bg-secondary/50"
                  }`}
                  data-testid={`carousel-architecture-indicator-${idx}`}
                  aria-label={`Go to layer ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="h-10 w-10 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary hover:bg-secondary/20 transition-all hover:scale-110"
              aria-label="Next layers"
              data-testid="button-next-architecture"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-8 text-sm text-muted-foreground">
            <span className="font-medium text-secondary">{currentIndex + 1}</span>
            <span> / {architectureLayers.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
