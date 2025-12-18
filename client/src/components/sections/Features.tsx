import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, Shield, Globe, Cpu, Layers, BarChart3, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Built on a next-gen edge network for zero-latency performance globally."
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade encryption and SOC2 compliance out of the box."
  },
  {
    icon: Globe,
    title: "Global Scale",
    description: "Deploy to 35+ regions with a single click. Automatic scaling included."
  },
  {
    icon: Cpu,
    title: "AI Powered",
    description: "Predictive scaling and automated optimization driven by neural networks."
  },
  {
    icon: Layers,
    title: "Seamless Integration",
    description: "Connects with your existing stack via GraphQL or REST APIs instantly."
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Deep insights into your application performance and user behavior."
  }
];

export function Features() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % features.length);
  };

  // Show 3 features at a time on desktop, 1 on mobile
  const visibleCount = 3;
  const visibleFeatures = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleFeatures.push(features[(currentIndex + i) % features.length]);
  }

  return (
    <section id="features" className="py-24 relative bg-background/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">
            Everything you need to <span className="text-gradient-primary">scale</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Powerful features designed to help you build faster and manage less.
            Focus on your product, not the infrastructure.
          </p>
        </div>

        <div className="relative">
          {/* Carousel */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {visibleFeatures.map((feature, idx) => (
              <motion.div
                key={`${currentIndex}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="glass-card border-0 h-full hover:bg-white/5 transition-colors duration-300 group">
                  <CardContent className="p-8">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 font-display">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/20 transition-all hover:scale-110"
              aria-label="Previous features"
              data-testid="button-prev-features"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {features.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex ? "bg-primary w-8" : "bg-primary/30 w-2 hover:bg-primary/50"
                  }`}
                  data-testid={`carousel-feature-indicator-${idx}`}
                  aria-label={`Go to feature ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="h-10 w-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/20 transition-all hover:scale-110"
              aria-label="Next features"
              data-testid="button-next-features"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-8 text-sm text-muted-foreground">
            <span className="font-medium text-primary">{currentIndex + 1}</span>
            <span> / {features.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
