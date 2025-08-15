import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema } from "@shared/schema";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send, MessageCircle, Zap, Globe } from "lucide-react";
import { personalInfo } from "@/lib/data";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import FloatingChatbot from "@/components/floating-chatbot";
import type { InsertContact } from "@shared/schema";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
  });

  const contactMutation = useMutation({
    mutationFn: (data: InsertContact) => 
      apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for your message. I'll get back to you soon.",
      });
      reset();
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Send Message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  const contactItems = [
    {
      icon: <Mail className="w-6 h-6 text-white" />,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "from-primary to-blue-600",
      description: "Send me an email",
    },
    {
      icon: <Phone className="w-6 h-6 text-white" />,
      label: "Phone",
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      color: "from-secondary to-orange-600",
      description: "Call me directly",
    },
    {
      icon: <MapPin className="w-6 h-6 text-white" />,
      label: "Location",
      value: personalInfo.location,
      href: null,
      color: "from-chart-3 to-green-600",
      description: "Find me here",
    },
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
        {/* Animated wave background */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -top-1/2 -right-1/2 w-96 h-96 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)"
            }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: 360,
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
          />
          <motion.div
            className="absolute -bottom-1/2 -left-1/2 w-96 h-96 rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%)"
            }}
            animate={{
              scale: [1.2, 1, 1.2],
              rotate: -360,
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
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
              Let's <span className="gradient-text">Connect</span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ready to discuss your next engineering project? Let's turn your vision into reality.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="space-y-8"
            >
              <div className="bg-card/50 backdrop-blur-sm p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.8 }}
                  className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center mb-6"
                >
                  <MessageCircle className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="font-bold text-2xl mb-4 text-foreground">
                  Ready to discuss your next project?
                </h3>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  With over two decades of experience in engineering excellence, I'm ready to contribute to your next major project. Let's discuss how we can achieve outstanding results together.
                </p>
              </div>

              <div className="space-y-6">
                {contactItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -50, rotateY: -15 }}
                    animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                    whileHover={{ 
                      x: 10, 
                      scale: 1.02,
                      transition: { duration: 0.3 }
                    }}
                    className="group"
                  >
                    <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-6 rounded-2xl border border-border group-hover:border-primary/50 transition-all duration-500 backdrop-blur-sm">
                      <div className="flex items-center gap-6">
                        <motion.div 
                          className={`w-16 h-16 bg-gradient-to-r ${item.color} rounded-2xl flex items-center justify-center relative overflow-hidden`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          {item.icon}
                          <motion.div
                            className="absolute inset-0 bg-white/20"
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: "linear",
                              delay: index * 0.5
                            }}
                          />
                        </motion.div>
                        <div className="flex-1">
                          <div className="font-semibold text-lg text-foreground mb-1">
                            {item.label}
                          </div>
                          <div className="text-sm text-muted-foreground mb-2">
                            {item.description}
                          </div>
                          {item.href ? (
                            <motion.a
                              href={item.href}
                              className="text-primary hover:text-secondary transition-colors font-medium"
                              whileHover={{ scale: 1.05 }}
                              data-testid={`contact-${item.label.toLowerCase()}`}
                            >
                              {item.value}
                            </motion.a>
                          ) : (
                            <div className="text-foreground font-medium" data-testid={`contact-${item.label.toLowerCase()}`}>
                              {item.value}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100, rotateY: 15 }}
              animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="relative"
            >
              <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 p-8 rounded-2xl border border-border backdrop-blur-sm hover:border-secondary/50 transition-all duration-500 relative overflow-hidden">
                {/* Animated circuit lines */}
                <motion.div
                  className="absolute top-0 right-0 w-24 h-24 opacity-10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                >
                  <Globe className="w-full h-full text-secondary" />
                </motion.div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-8">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.8 }}
                      className="w-12 h-12 bg-gradient-to-r from-secondary to-primary rounded-xl flex items-center justify-center"
                    >
                      <Send className="w-6 h-6 text-white" />
                    </motion.div>
                    <h3 className="font-bold text-2xl text-foreground">
                      Send Message
                    </h3>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Input
                          {...register("name")}
                          placeholder="Your Name"
                          className="bg-background/50 border-border focus:border-primary backdrop-blur-sm h-12"
                          data-testid="input-name"
                        />
                        {errors.name && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-destructive text-sm mt-2"
                          >
                            {errors.name.message}
                          </motion.p>
                        )}
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Input
                          {...register("email")}
                          type="email"
                          placeholder="Your Email"
                          className="bg-background/50 border-border focus:border-primary backdrop-blur-sm h-12"
                          data-testid="input-email"
                        />
                        {errors.email && (
                          <motion.p 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-destructive text-sm mt-2"
                          >
                            {errors.email.message}
                          </motion.p>
                        )}
                      </motion.div>
                    </div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Input
                        {...register("subject")}
                        placeholder="Subject"
                        className="bg-background/50 border-border focus:border-primary backdrop-blur-sm h-12"
                        data-testid="input-subject"
                      />
                      {errors.subject && (
                        <motion.p 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-destructive text-sm mt-2"
                        >
                          {errors.subject.message}
                        </motion.p>
                      )}
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Textarea
                        {...register("message")}
                        placeholder="Your Message"
                        rows={6}
                        className="bg-background/50 border-border focus:border-primary resize-none backdrop-blur-sm"
                        data-testid="textarea-message"
                      />
                      {errors.message && (
                        <motion.p 
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-destructive text-sm mt-2"
                        >
                          {errors.message.message}
                        </motion.p>
                      )}
                    </motion.div>

                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button
                        type="submit"
                        size="lg"
                        disabled={contactMutation.isPending}
                        className="w-full bg-gradient-to-r from-primary via-secondary to-primary text-white font-semibold hover:opacity-90 h-14 text-lg relative overflow-hidden group"
                        data-testid="button-send-message"
                      >
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        />
                        <div className="relative z-10 flex items-center justify-center gap-3">
                          {contactMutation.isPending ? (
                            <>
                              <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                              >
                                <Zap className="w-5 h-5" />
                              </motion.div>
                              Sending...
                            </>
                          ) : (
                            <>
                              <Send className="w-5 h-5" />
                              Send Message
                            </>
                          )}
                        </div>
                      </Button>
                    </motion.div>
                  </form>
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