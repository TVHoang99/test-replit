import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Database, Code2, Cloud, Shield } from "lucide-react";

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

        <div className="grid md:grid-cols-2 gap-8">
          {architectureLayers.map((layer, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
            >
              <Card className="glass-card border-0 group hover:bg-white/5 transition-colors h-full">
                <CardHeader>
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <layer.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div className="text-xs font-bold text-primary opacity-50">LAYER {idx + 1}</div>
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
      </div>
    </section>
  );
}
