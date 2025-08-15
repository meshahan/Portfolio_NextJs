import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";
import { Cog, Award, Code, Zap, Cpu, Database } from "lucide-react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import FloatingChatbot from "@/components/floating-chatbot";

export default function Skills() {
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
        {/* Circuit board background */}
        <div className="absolute inset-0 overflow-hidden opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <motion.path
                  d="M 10,0 L 10,10 L 20,10 M 0,10 L 10,10"
                  stroke="currentColor"
                  strokeWidth="0.5"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
                />
                <circle cx="10" cy="10" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#circuit)" />
          </svg>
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
              Skills & <span className="gradient-text">Expertise</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Comprehensive technical expertise backed by industry certifications and cutting-edge tools
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Technical Skills */}
            <motion.div
              initial={{ opacity: 0, x: -100, rotateY: -15 }}
              animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { duration: 0.3 }
              }}
              className="relative group"
              data-testid="skills-technical"
            >
              <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm group-hover:border-primary/50 transition-all duration-500 relative overflow-hidden">
                {/* Animated background pattern */}
                <motion.div
                  className="absolute top-0 right-0 w-32 h-32 opacity-10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  <Cpu className="w-full h-full text-primary" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div 
                    className="text-4xl text-primary mb-6 inline-block"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Cog />
                  </motion.div>
                  <h3 className="font-bold text-2xl mb-6 gradient-text">Technical Expertise</h3>
                  <div className="space-y-6">
                    {skills.technical.map((skill, index) => (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, x: -20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                        className="group/skill"
                      >
                        <div className="flex justify-between mb-3">
                          <span className="font-medium group-hover:text-primary transition-colors">
                            {skill.name}
                          </span>
                          <motion.span 
                            className="text-primary font-semibold"
                            whileHover={{ scale: 1.1 }}
                          >
                            {skill.level}%
                          </motion.span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={isInView ? { width: `${skill.level}%` } : {}}
                            transition={{ duration: 1.5, delay: 1 + index * 0.2 }}
                            className="h-full bg-gradient-to-r from-primary via-secondary to-primary rounded-full relative overflow-hidden"
                          >
                            <motion.div
                              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                              animate={{ x: ["-100%", "100%"] }}
                              transition={{ 
                                duration: 2,
                                repeat: Infinity,
                                ease: "linear",
                                delay: 1.5 + index * 0.2
                              }}
                            />
                          </motion.div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Industry Standards */}
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              whileHover={{ 
                y: -10,
                scale: 1.02,
                transition: { duration: 0.3 }
              }}
              className="relative group"
              data-testid="skills-standards"
            >
              <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm group-hover:border-secondary/50 transition-all duration-500 relative overflow-hidden">
                <motion.div
                  className="absolute bottom-0 left-0 w-24 h-24 opacity-10"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                >
                  <Award className="w-full h-full text-secondary" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div 
                    className="text-4xl text-secondary mb-6 inline-block"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Award />
                  </motion.div>
                  <h3 className="font-bold text-2xl mb-6 text-secondary">Standards & Codes</h3>
                  <div className="space-y-4">
                    {skills.standards.map((standard, index) => (
                      <motion.div
                        key={standard}
                        initial={{ opacity: 0, x: 20 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                        whileHover={{ x: 10 }}
                        className="flex items-center gap-4 group/item hover:bg-secondary/10 p-3 rounded-lg transition-all duration-300"
                      >
                        <motion.div 
                          className="w-3 h-3 bg-gradient-to-r from-secondary to-primary rounded-full flex-shrink-0"
                          whileHover={{ scale: 1.5 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="text-foreground group-hover/item:text-secondary transition-colors">
                          {standard}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Software Proficiency */}
            <motion.div
              initial={{ opacity: 0, x: 100, rotateY: 15 }}
              animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: 1 }}
              whileHover={{ 
                y: -10,
                rotateY: -5,
                transition: { duration: 0.3 }
              }}
              className="relative group"
              data-testid="skills-software"
            >
              <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm group-hover:border-chart-3/50 transition-all duration-500 relative overflow-hidden">
                <motion.div
                  className="absolute top-0 left-0 w-20 h-20 opacity-10"
                  animate={{ 
                    rotate: 360,
                    scale: [1, 1.2, 1]
                  }}
                  transition={{ 
                    duration: 15, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                >
                  <Database className="w-full h-full text-chart-3" />
                </motion.div>

                <div className="relative z-10">
                  <motion.div 
                    className="text-4xl text-chart-3 mb-6 inline-block"
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.8 }}
                  >
                    <Code />
                  </motion.div>
                  <h3 className="font-bold text-2xl mb-6 text-chart-3">Software Proficiency</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {skills.software.map((software, index) => (
                      <motion.div
                        key={software.name}
                        initial={{ opacity: 0, scale: 0, rotate: 180 }}
                        animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                        transition={{ 
                          duration: 0.6, 
                          delay: 1.2 + index * 0.1,
                          type: "spring",
                          stiffness: 200
                        }}
                        whileHover={{ 
                          scale: 1.1, 
                          rotate: 5,
                          y: -5
                        }}
                        className="bg-gradient-to-br from-muted via-muted/80 to-accent/20 p-4 rounded-xl text-center transition-all duration-300 hover:shadow-lg group/software border border-border hover:border-chart-3/50"
                      >
                        <motion.div 
                          className={`text-2xl mb-3 ${software.color}`}
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          <i className={software.icon}></i>
                        </motion.div>
                        <div className="font-medium group-hover/software:text-chart-3 transition-colors">
                          {software.name}
                        </div>
                        
                        {/* Subtle tech animation */}
                        <motion.div
                          className="w-full h-1 bg-chart-3/20 rounded-full mt-2 overflow-hidden hover:bg-chart-3/40 transition-colors duration-300"
                        >
                          <motion.div
                            className="h-full bg-chart-3 rounded-full"
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear",
                              delay: index * 0.2
                            }}
                          />
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
      
      <Footer />
      <FloatingChatbot />
    </div>
  );
}