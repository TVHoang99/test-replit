import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/sections/CTA";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, MapPin, Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", company: "", message: "" });
      setSubmitted(false);
    }, 2000);
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "hello@nexus.dev", href: "mailto:hello@nexus.dev" },
    { icon: Phone, label: "Phone", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
    { icon: MapPin, label: "Address", value: "San Francisco, CA", href: "#" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-[60vh] flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background z-0" />
          
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Get in Touch
              </div>
              
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
                Let's talk about your <span className="text-gradient-primary">next project</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
                Have questions about Nexus? Our team is here to help. Reach out and let's discuss how 
                we can accelerate your workflow.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                <Card className="glass-card border-0">
                  <CardContent className="p-8 md:p-12">
                    <h2 className="text-3xl font-display font-bold mb-8">Send us a message</h2>
                    
                    {submitted ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-12 text-center"
                      >
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/20 mb-4">
                          <ArrowRight className="h-8 w-8 text-secondary" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Message sent!</h3>
                        <p className="text-muted-foreground">Thank you for reaching out. We'll get back to you soon.</p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium mb-2">Name</label>
                            <Input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Your name"
                              required
                              className="bg-white/5 border-white/10 focus:border-primary/50 rounded-lg"
                              data-testid="input-name"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium mb-2">Email</label>
                            <Input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="your@email.com"
                              required
                              className="bg-white/5 border-white/10 focus:border-primary/50 rounded-lg"
                              data-testid="input-email"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-2">Company</label>
                          <Input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            placeholder="Your company"
                            className="bg-white/5 border-white/10 focus:border-primary/50 rounded-lg"
                            data-testid="input-company"
                          />
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium mb-2">Message</label>
                          <Textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell us about your project..."
                            required
                            className="bg-white/5 border-white/10 focus:border-primary/50 rounded-lg min-h-32 resize-none"
                            data-testid="textarea-message"
                          />
                        </div>
                        
                        <Button
                          type="submit"
                          className="w-full bg-primary hover:bg-primary/90 text-white h-12 rounded-lg font-medium"
                          data-testid="button-send-message"
                        >
                          Send Message
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </motion.div>

              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h3 className="text-2xl font-display font-bold mb-8">Contact information</h3>
                  
                  <div className="space-y-6">
                    {contactInfo.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.href}
                        className="flex gap-4 p-4 rounded-lg hover:bg-white/5 transition-colors group"
                        data-testid={`link-${item.label.toLowerCase()}`}
                      >
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                          <item.icon className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{item.label}</p>
                          <p className="font-medium">{item.value}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="pt-8 border-t border-white/5">
                  <h4 className="font-bold mb-4">Response time</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    We typically respond to inquiries within 24 hours. For urgent matters, please call us directly.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
}
