import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";
import { Cog, Award, Code } from "lucide-react";

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-20 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display font-bold text-4xl md:text-6xl text-center mb-16"
        >
          Skills & <span className="gradient-text">Expertise</span>
        </motion.h2>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Technical Skills */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            whileHover={{ y: -5 }}
            className="card-hover bg-card p-8 rounded-xl border border-border"
            data-testid="skills-technical"
          >
            <div className="text-4xl text-primary mb-6">
              <Cog />
            </div>
            <h3 className="font-bold text-2xl mb-6">Technical Expertise</h3>
            <div className="space-y-4">
              {skills.technical.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex justify-between mb-2">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-primary font-semibold">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                      className="progress-bar h-2 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Industry Standards */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ y: -5 }}
            className="card-hover bg-card p-8 rounded-xl border border-border"
            data-testid="skills-standards"
          >
            <div className="text-4xl text-secondary mb-6">
              <Award />
            </div>
            <h3 className="font-bold text-2xl mb-6">Standards & Codes</h3>
            <div className="space-y-3">
              {skills.standards.map((standard, index) => (
                <motion.div
                  key={standard}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                  <span className="text-foreground">{standard}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Software Proficiency */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ y: -5 }}
            className="card-hover bg-card p-8 rounded-xl border border-border"
            data-testid="skills-software"
          >
            <div className="text-4xl text-chart-3 mb-6">
              <Code />
            </div>
            <h3 className="font-bold text-2xl mb-6">Software Proficiency</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {skills.software.map((software, index) => (
                <motion.div
                  key={software.name}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-muted p-3 rounded-lg text-center transition-colors hover:bg-accent"
                >
                  <div className={`text-xl mb-2 ${software.color}`}>
                    <i className={software.icon}></i>
                  </div>
                  <div className="font-medium">{software.name}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
