import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { majorProjects } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import FloatingChatbot from "@/components/floating-chatbot";
import { ExternalLink, Zap } from "lucide-react";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-24 pb-20 min-h-screen relative overflow-hidden"
        ref={ref}
      >
        {/* Animated particle background */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <motion.h1 
              className="font-display font-black text-5xl md:text-7xl lg:text-8xl mb-8"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              Major <span className="gradient-text">Projects</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Discover the engineering marvels and complex projects I've delivered across the Gulf region
            </motion.p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {majorProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 100, rotateX: -15 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -20,
                  rotateX: 5,
                  rotateY: 5,
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d", perspective: 1000 }}
                className="group relative"
                data-testid={`project-card-${project.id}`}
              >
                <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 rounded-2xl overflow-hidden border border-border backdrop-blur-sm group-hover:border-primary/50 transition-all duration-500 relative">
                  {/* Glow effect on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                    style={{ filter: "blur(20px)" }}
                  />
                  
                  <div className="relative z-10">
                    <div className="relative overflow-hidden">
                      <motion.img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-48 object-cover"
                        whileHover={{ scale: 1.15 }}
                        transition={{ duration: 0.6 }}
                      />
                      
                      {/* Overlay with animated lines */}
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        <motion.div
                          className="absolute top-4 right-4 w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                          whileHover={{ scale: 1.2, rotate: 90 }}
                          transition={{ duration: 0.3 }}
                        >
                          <ExternalLink className="w-4 h-4 text-primary" />
                        </motion.div>
                      </div>

                      {/* Animated scanner line */}
                      <motion.div
                        className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "linear",
                          delay: index * 0.2
                        }}
                      />
                    </div>
                    
                    <div className="p-6 relative">
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.8 }}
                          className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center"
                        >
                          <Zap className="w-4 h-4 text-white" />
                        </motion.div>
                        <h3 className="font-bold text-xl text-foreground group-hover:gradient-text transition-all duration-300">
                          {project.title}
                        </h3>
                      </div>
                      
                      <p className="text-primary text-sm mb-4 font-medium">
                        {project.subtitle}
                      </p>
                      
                      <p className="text-muted-foreground mb-6 leading-relaxed group-hover:text-foreground transition-colors duration-300">
                        {project.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, tagIndex) => (
                          <motion.div
                            key={tag}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ 
                              duration: 0.4, 
                              delay: 0.8 + index * 0.1 + tagIndex * 0.05 
                            }}
                            whileHover={{ scale: 1.1 }}
                          >
                            <Badge
                              variant="secondary"
                              className={`text-xs transition-all duration-300 hover:shadow-lg ${
                                tagIndex === 0
                                  ? "bg-primary/20 text-primary hover:bg-primary/30"
                                  : tagIndex === 1
                                  ? "bg-secondary/20 text-secondary hover:bg-secondary/30"
                                  : "bg-accent text-accent-foreground hover:bg-accent/80"
                              }`}
                            >
                              {tag}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>

                      {/* Tech grid pattern overlay */}
                      <div className="absolute bottom-0 right-0 w-16 h-16 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                        <div className="grid grid-cols-4 gap-1 h-full">
                          {Array.from({ length: 16 }).map((_, i) => (
                            <motion.div
                              key={i}
                              className="bg-primary rounded-sm"
                              animate={{ opacity: [0.3, 1, 0.3] }}
                              transition={{
                                duration: 1.5,
                                repeat: Infinity,
                                delay: i * 0.1,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
      
      <Footer />
      <FloatingChatbot />
    </div>
  );
}