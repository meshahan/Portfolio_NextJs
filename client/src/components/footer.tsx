import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 md:mb-0"
          >
            <div className="font-display font-bold text-2xl gradient-text mb-2">
              SHAHAN NAFEES
            </div>
            <p className="text-muted-foreground">
              Engineering Excellence | Project Leadership
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-4"
          >
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={`mailto:${personalInfo.email}`}
              className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center hover:bg-primary transition-colors group"
              data-testid="footer-email-link"
            >
              <Mail className="w-5 h-5 text-muted-foreground group-hover:text-white" />
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              href={`tel:${personalInfo.phone}`}
              className="w-12 h-12 bg-muted rounded-lg flex items-center justify-center hover:bg-chart-3 transition-colors group"
              data-testid="footer-phone-link"
            >
              <Phone className="w-5 h-5 text-muted-foreground group-hover:text-white" />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="border-t border-border mt-8 pt-8 text-center text-muted-foreground"
        >
          <p>
            &copy; 2024 {personalInfo.name}. All rights reserved. | Mechanical Engineer | {personalInfo.experience} Experience
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
