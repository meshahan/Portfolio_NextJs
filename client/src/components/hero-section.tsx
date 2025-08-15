import { motion } from "framer-motion";
import { ChevronDown, Download, Zap, Cpu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function HeroSection() {
  const downloadResume = () => {
    // Create a link to download the resume file
    const link = document.createElement('a');
    link.href = '/Shahan-Nafees-Resume.pdf';
    link.download = 'Shahan-Nafees-Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative hero-bg overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute inset-0">
        <div className="tech-grid absolute inset-0 opacity-30" />
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.4, 1, 0.4],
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

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="animate-fade-in"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-display font-black text-4xl md:text-6xl lg:text-8xl leading-none mb-8 relative"
          >
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="block hover:animate-glitch transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              I DELIVER
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="block gradient-text hover:animate-glitch transition-all duration-300 relative"
              whileHover={{ scale: 1.05 }}
            >
              ENGINEERING
              <motion.div
                className="absolute -top-2 -right-2 w-4 h-4"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Cpu className="w-full h-full text-primary/60" />
              </motion.div>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="block hover:animate-glitch transition-all duration-300"
              whileHover={{ scale: 1.05 }}
            >
              EXCELLENCE
            </motion.span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            20+ years of expertise in Oil & Gas, EPC Construction, and Project Management across the Gulf region
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="/projects">
              <motion.div
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
                  data-testid="button-view-projects"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="relative z-10 flex items-center gap-2">
                    <Zap className="w-4 h-4" />
                    View My Projects
                  </div>
                </Button>
              </motion.div>
            </Link>
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={downloadResume}
                variant="outline"
                size="lg"
                className="border-2 border-primary hover:bg-primary hover:text-primary-foreground text-primary px-8 py-4 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm bg-background/50"
                data-testid="button-download-resume"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <Download className="w-4 h-4" />
                </motion.div>
                Download Resume
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced floating scroll indicator */}
      <Link href="/about">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-float cursor-pointer group"
          whileHover={{ scale: 1.2 }}
        >
          <div className="relative p-4 rounded-full bg-muted/20 backdrop-blur-sm border border-border group-hover:border-primary/50 transition-all duration-300">
            <ChevronDown className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
            <motion.div
              className="absolute inset-0 rounded-full bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </Link>
    </section>
  );
}
