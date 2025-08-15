import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, User, Briefcase, Code, FolderOpen, Mail } from "lucide-react";
import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import Footer from "@/components/footer";
import FloatingChatbot from "@/components/floating-chatbot";
import { Button } from "@/components/ui/button";
import { personalInfo } from "@/lib/data";

export default function Home() {
  const quickLinks = [
    {
      href: "/about",
      title: "About Me",
      description: "Discover my professional journey and engineering expertise",
      icon: <User className="w-6 h-6" />,
      color: "from-blue-600 to-purple-600",
      stats: "20+ Years Experience"
    },
    {
      href: "/experience",
      title: "Experience",
      description: "Explore my career timeline and major project achievements",
      icon: <Briefcase className="w-6 h-6" />,
      color: "from-green-600 to-blue-600",
      stats: "50+ Major Projects"
    },
    {
      href: "/projects",
      title: "Projects",
      description: "View detailed case studies of engineering solutions I've delivered",
      icon: <FolderOpen className="w-6 h-6" />,
      color: "from-purple-600 to-pink-600",
      stats: "Gulf Region Focus"
    },
    {
      href: "/skills",
      title: "Skills",
      description: "Technical expertise, certifications, and software proficiency",
      icon: <Code className="w-6 h-6" />,
      color: "from-orange-600 to-red-600",
      stats: "Multiple Certifications"
    },
    {
      href: "/contact",
      title: "Contact",
      description: "Ready to discuss your next engineering project? Let's connect",
      icon: <Mail className="w-6 h-6" />,
      color: "from-teal-600 to-green-600",
      stats: "Always Available"
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navigation />
      <HeroSection />
      
      {/* Portfolio Sections Preview */}
      <section className="py-20 bg-card/30 relative overflow-hidden">
        <div className="absolute inset-0 tech-grid opacity-20" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-black text-4xl md:text-6xl mb-8">
              Explore My <span className="gradient-text">Portfolio</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Navigate through different sections to discover my engineering expertise, project achievements, and professional journey.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {quickLinks.map((link, index) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 50, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -10, 
                  rotateX: 5,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                <Link href={link.href}>
                  <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm hover:border-primary/50 transition-all duration-500 cursor-pointer relative overflow-hidden h-full">
                    {/* Animated background gradient */}
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-r ${link.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}
                    />
                    
                    {/* Floating particles */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-1 h-1 bg-primary rounded-full"
                          style={{
                            left: `${i * 8}px`,
                            top: `${i * 4}px`,
                          }}
                          animate={{
                            y: [0, -10, 0],
                            opacity: [0.3, 1, 0.3],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.2,
                          }}
                        />
                      ))}
                    </div>
                    
                    <div className="relative z-10">
                      <motion.div
                        className={`w-16 h-16 bg-gradient-to-r ${link.color} rounded-2xl flex items-center justify-center mb-6 text-white`}
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.8 }}
                      >
                        {link.icon}
                      </motion.div>
                      
                      <h3 className="font-bold text-2xl mb-4 group-hover:gradient-text transition-all duration-300">
                        {link.title}
                      </h3>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                        {link.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-primary">
                          {link.stats}
                        </span>
                        <motion.div
                          className="flex items-center gap-2 text-primary group-hover:text-secondary transition-colors duration-300"
                          whileHover={{ x: 5 }}
                        >
                          <span className="text-sm font-medium">Explore</span>
                          <ArrowRight className="w-4 h-4" />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm max-w-2xl mx-auto">
              <h3 className="font-bold text-2xl mb-4">
                Ready to Start Your Next Project?
              </h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how my engineering expertise can bring your vision to life.
              </p>
              <Link href="/contact">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white font-semibold px-8 py-3 text-lg">
                    Get In Touch
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      
      <Footer />
      <FloatingChatbot />
    </div>
  );
}
