import { motion } from "framer-motion";

export function Performance() {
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

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { metric: "< 50ms", label: "API Response Time", color: "from-primary to-purple-600" },
            { metric: "99.99%", label: "Uptime SLA", color: "from-secondary to-cyan-400" },
            { metric: "35+", label: "Global Regions", color: "from-amber-500 to-orange-500" }
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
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
      </div>
    </section>
  );
}
