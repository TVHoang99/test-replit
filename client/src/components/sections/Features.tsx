import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Zap, Shield, Globe, Cpu, Layers, BarChart3 } from "lucide-react";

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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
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
      </div>
    </section>
  );
}
