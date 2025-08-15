import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import FloatingChatbot from "@/components/floating-chatbot";
import { Calendar, MapPin, Building, Users } from "lucide-react";

export default function Experience() {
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
        {/* Animated background grid */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(59,130,246,0.1)_25%,rgba(59,130,246,0.1)_26%,transparent_27%,transparent_74%,rgba(59,130,246,0.1)_75%,rgba(59,130,246,0.1)_76%,transparent_77%,transparent)] bg-[length:100px_100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(251,191,36,0.1)_25%,rgba(251,191,36,0.1)_26%,transparent_27%,transparent_74%,rgba(251,191,36,0.1)_75%,rgba(251,191,36,0.1)_76%,transparent_77%,transparent)] bg-[length:100px_100px]" />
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
              Career <span className="gradient-text">Journey</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Two decades of engineering excellence across major projects in the Gulf region
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Enhanced Timeline line with glow effect */}
            <motion.div 
              initial={{ height: 0 }}
              animate={isInView ? { height: "100%" } : {}}
              transition={{ duration: 2, delay: 0.5 }}
              className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary via-secondary to-primary hidden md:block"
              style={{
                boxShadow: "0 0 20px rgba(59, 130, 246, 0.5), 0 0 40px rgba(59, 130, 246, 0.3)"
              }}
            />

            <div className="space-y-16">
              {experience.map((exp, index) => (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 100 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.6 + index * 0.2 }}
                  className={`flex items-center relative ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col md:flex-row`}
                >
                  <div
                    className={`w-full md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    } mb-8 md:mb-0`}
                  >
                    <motion.div
                      whileHover={{ 
                        y: -10,
                        scale: 1.02,
                        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
                      }}
                      className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm hover:border-primary/50 transition-all duration-500 group"
                      data-testid={`experience-card-${exp.id}`}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <motion.div
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.8 }}
                          className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center"
                        >
                          <Building className="w-6 h-6 text-white" />
                        </motion.div>
                        <div>
                          <h3 className="font-bold text-xl gradient-text group-hover:scale-105 transition-transform duration-300">
                            {exp.title}
                          </h3>
                          <p className="text-secondary font-semibold">{exp.company}</p>
                        </div>
                      </div>
                      
                      <h4 className="font-semibold text-lg mb-4 text-foreground">
                        {exp.project}
                      </h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          <span className="text-sm">{exp.client}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className={`w-3 h-3 rounded-full ${
                            exp.duration === "Long Term" ? "bg-green-500" : "bg-orange-500"
                          }`} />
                          <span className="text-sm font-medium">{exp.duration}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        {exp.responsibilities.slice(0, 3).map((responsibility, respIndex) => (
                          <motion.div
                            key={respIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.8 + index * 0.2 + respIndex * 0.1 }}
                            className="flex items-start gap-3 group-hover:translate-x-2 transition-transform duration-300"
                          >
                            <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full mt-2 flex-shrink-0" />
                            <p className="text-muted-foreground text-sm leading-relaxed">
                              {responsibility}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  </div>

                  {/* Enhanced Timeline dot with pulse animation */}
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.2 }}
                    className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-background hidden md:block z-20 shadow-lg"
                    style={{
                      boxShadow: "0 0 0 0 rgba(59, 130, 246, 0.7)"
                    }}
                  >
                    <motion.div
                      animate={{
                        boxShadow: [
                          "0 0 0 0 rgba(59, 130, 246, 0.7)",
                          "0 0 0 10px rgba(59, 130, 246, 0)",
                          "0 0 0 0 rgba(59, 130, 246, 0)"
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: 1 + index * 0.3
                      }}
                      className="absolute inset-0 rounded-full"
                    />
                  </motion.div>

                  <div className="w-full md:w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>
      
      <Footer />
      <FloatingChatbot />
    </div>
  );
}