import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import heroImage1 from "@assets/generated_images/abstract_dark_tech_background_with_glowing_geometric_glass_shapes..png";
import heroImage2 from "@assets/generated_images/modern_holographic_workspace_environment.png";
import heroImage3 from "@assets/generated_images/abstract_flowing_data_visualization.png";
import heroImage4 from "@assets/generated_images/futuristic_control_center_dashboard.png";
import { useState, useEffect } from "react";

const carouselPhrases = [
  "Workflow Automation",
  "Process Optimization",
  "Intelligent Scaling",
  "Smart Integration",
  "Real-time Processing",
  "Automated Excellence"
];

const heroImages = [
  heroImage1,
  heroImage2,
  heroImage3,
  heroImage4
];

export function Hero() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prev) => (prev + 1) % carouselPhrases.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0" />
      
      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            v2.0 is now live
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
            Future of <br />
            <span className="h-24 md:h-32 overflow-hidden inline-block relative">
              <motion.span
                key={currentTextIndex}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={{ duration: 0.5 }}
                className="text-gradient-primary block"
              >
                {carouselPhrases[currentTextIndex]}
              </motion.span>
            </span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            Build, scale, and automate your entire business stack with Nexus. 
            The intelligent platform designed for modern engineering teams.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white h-12 px-8 rounded-full text-base shadow-lg shadow-primary/25 transition-all hover:scale-105">
              Start Building <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="h-12 px-8 rounded-full text-base border-white/10 hover:bg-white/5 backdrop-blur-sm">
              <PlayCircle className="mr-2 h-4 w-4" /> Watch Demo
            </Button>
          </div>

          <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-8 w-8 rounded-full bg-muted border border-background flex items-center justify-center text-xs font-bold bg-gradient-to-br from-white/10 to-white/5">
                  {i}
                </div>
              ))}
            </div>
            <p>Trusted by 10,000+ developers</p>
          </div>

          {/* Text Carousel Indicators */}
          <div className="mt-8 flex gap-2">
            {carouselPhrases.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={() => setCurrentTextIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  idx === currentTextIndex ? "bg-primary w-6" : "bg-primary/30 w-1.5 hover:bg-primary/50"
                }`}
                data-testid={`carousel-text-indicator-${idx}`}
              />
            ))}
          </div>
        </motion.div>

        {/* Image Carousel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          {/* Main Carousel */}
          <div className="relative z-10 rounded-2xl overflow-hidden glass-card p-2 group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 mix-blend-overlay z-20 rounded-xl pointer-events-none" />
            
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5 }}
              className="rounded-xl overflow-hidden"
            >
              <img 
                src={heroImages[currentImageIndex]} 
                alt={`Slide ${currentImageIndex + 1}`}
                className="w-full h-auto object-cover shadow-2xl"
                data-testid={`carousel-image-${currentImageIndex}`}
              />
            </motion.div>

            {/* Navigation Buttons */}
            <button
              onClick={handlePrevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous slide"
              data-testid="button-prev-image"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            <button
              onClick={handleNextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-110 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next slide"
              data-testid="button-next-image"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Image Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              {heroImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentImageIndex ? "bg-white w-6" : "bg-white/40 w-2 hover:bg-white/60"
                  }`}
                  data-testid={`carousel-image-indicator-${idx}`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
          
          {/* Floating Elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 w-32 h-32 bg-secondary/30 rounded-full blur-3xl z-0" 
          />
          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/30 rounded-full blur-3xl z-0" 
          />
        </motion.div>
      </div>
    </section>
  );
}
