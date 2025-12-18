import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const performanceStats = [
  { metric: "< 50ms", label: "API Response Time", color: "from-primary to-purple-600" },
  { metric: "99.99%", label: "Uptime SLA", color: "from-secondary to-cyan-400" },
  { metric: "35+", label: "Global Regions", color: "from-amber-500 to-orange-500" }
];

export function Performance() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + performanceStats.length) % performanceStats.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % performanceStats.length);
  };

  // Show 1 item on mobile, 3 on desktop
  const visibleCount = 3;
  const visibleStats = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleStats.push(performanceStats[(currentIndex + i) % performanceStats.length]);
  }

  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Performance at <span className="text-gradient-primary">scale</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Designed from the ground up to deliver blazing-fast speeds across the globe.
          </p>
        </div>

        <div className="relative">
          {/* Carousel */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {visibleStats.map((stat, idx) => (
              <motion.div
                key={`${currentIndex}-${idx}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="glass-card border-0 p-8 text-center rounded-xl h-full hover:bg-white/5 transition-colors">
                  <div className={`text-5xl md:text-6xl font-bold font-display bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform origin-center`}>
                    {stat.metric}
                  </div>
                  <p className="text-muted-foreground text-lg">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={handlePrev}
              className="h-10 w-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 hover:bg-amber-500/20 transition-all hover:scale-110"
              aria-label="Previous stats"
              data-testid="button-prev-performance"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Indicators */}
            <div className="flex gap-2">
              {performanceStats.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex ? "bg-amber-500 w-8" : "bg-amber-500/30 w-2 hover:bg-amber-500/50"
                  }`}
                  data-testid={`carousel-performance-indicator-${idx}`}
                  aria-label={`Go to stat ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="h-10 w-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 hover:bg-amber-500/20 transition-all hover:scale-110"
              aria-label="Next stats"
              data-testid="button-next-performance"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-8 text-sm text-muted-foreground">
            <span className="font-medium text-amber-500">{currentIndex + 1}</span>
            <span> / {performanceStats.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
