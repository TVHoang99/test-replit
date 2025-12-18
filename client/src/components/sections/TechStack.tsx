import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const technologies = [
  { category: "Frontend", items: ["React 19", "TypeScript", "Tailwind CSS", "Framer Motion"] },
  { category: "Backend", items: ["Node.js", "Express", "Drizzle ORM", "PostgreSQL"] },
  { category: "Infrastructure", items: ["Vite", "Docker", "Kubernetes", "CDN Global"] },
  { category: "DevOps", items: ["GitHub Actions", "Automated Testing", "Monitoring", "Logging"] }
];

export function TechStack() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Built on <span className="text-gradient-primary">modern technology</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            We use cutting-edge tools and frameworks to deliver unmatched performance and scalability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="glass-card border-0 h-full">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold font-display mb-4 text-primary">{tech.category}</h3>
                  <ul className="space-y-3">
                    {tech.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
