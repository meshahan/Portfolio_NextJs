import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import FloatingChatbot from "@/components/floating-chatbot";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { number: "20+", label: "Years Experience", icon: "🏆" },
    { number: "15+", label: "Gulf Projects", icon: "🌍" },
    { number: "50+", label: "Major Projects", icon: "🚀" },
    { number: "100%", label: "Success Rate", icon: "⚡" },
  ];

  const achievements = [
    "B.E (Mechanical Engineering) - NEDUET-Karachi, Pakistan (1999-2003)",
    "Certified Cloud Applied Generative AI Engineer (WMD) - Penaversity (2024-Continue)",
    "NDT UT Level II Certification - Pakistan",
    "ISO 9001-2008 Certification - Saudi Arabia",
    "Process Piping Design Using AutoCAD - Pakistan",
    "Primavera P6 Certification - Pakistan",
    "Solid Edge Certification - Singapore"
  ];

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
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-1/2 -right-1/2 w-96 h-96 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              rotate: -360,
              scale: [1.2, 1, 1.2]
            }}
            transition={{ 
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-1/2 -left-1/2 w-96 h-96 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-full blur-3xl"
          />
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
              About <span className="gradient-text">Me</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              A seasoned Mechanical Engineer with extensive experience in EPC Construction and O&M Projects for Oil & Gas Industries across the Gulf region.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300">
                <h3 className="font-bold text-2xl gradient-text mb-6">Professional Journey</h3>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    With over 20 years of engineering excellence, I have managed complex projects including petroleum plants, desalination facilities, and infrastructure development across the Gulf region.
                  </p>
                  <p>
                    My expertise spans EPC Construction, Project Management, and Operations & Maintenance for Oil & Gas Industries, with deep knowledge in Civil, Mechanical, Electrical, and Instrumentation works.
                  </p>
                  <p>
                    Throughout my career, I've gained experience in all Project Management stages, working in Design & Engineering, Estimation, Planning & Scheduling, Cost Control, and Contract Management.
                  </p>
                </div>
              </div>

              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border hover:border-secondary/50 transition-all duration-300">
                <h3 className="font-bold text-2xl text-secondary mb-6">Objective</h3>
                <p className="text-muted-foreground leading-relaxed italic">
                  "To use my knowledge and engineering skills for serving humankind and to earn a contented and honest life while applying various technical, management and other skills acquired during my academic and professional career."
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-gradient-to-br from-card via-card/80 to-muted/20 p-6 rounded-xl border border-border text-center group hover:border-primary/50 transition-all duration-300"
                    data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="text-4xl mb-2">{stat.icon}</div>
                    <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <div className="text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border hover:border-chart-3/50 transition-all duration-300">
                <h3 className="font-bold text-2xl text-chart-3 mb-6">Education & Certifications</h3>
                <div className="space-y-4">
                  {achievements.map((achievement, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                      className="flex items-start gap-3 group hover:translate-x-2 transition-transform duration-300"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-primary to-secondary rounded-full mt-3 flex-shrink-0 group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                        {achievement}
                      </span>
                    </motion.div>
                  ))}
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