import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/lib/data";

export default function ExperienceTimeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-20 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display font-bold text-4xl md:text-6xl text-center mb-16"
        >
          Career <span className="gradient-text">Journey</span>
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gradient-to-b from-primary to-secondary h-full hidden md:block"></div>

          <div className="space-y-16">
            {experience.slice(0, 5).map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex items-center relative ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col md:flex-row`}
              >
                <div
                  className={`w-full md:w-1/2 ${
                    index % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"
                  } mb-8 md:mb-0`}
                >
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="card-hover bg-card p-6 rounded-xl border border-border"
                    data-testid={`experience-card-${exp.id}`}
                  >
                    <h3 className="font-bold text-xl gradient-text mb-2">
                      {exp.title}
                    </h3>
                    <h4 className="font-semibold text-lg mb-2">
                      {exp.project}
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      {exp.period} • {exp.location}
                    </p>
                    <p className="text-foreground">
                      {exp.responsibilities[0]}
                    </p>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block z-10"></div>

                <div className="w-full md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
