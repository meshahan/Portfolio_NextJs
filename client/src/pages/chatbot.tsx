import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, Zap, MessageCircle, Cpu, Brain } from "lucide-react";
import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ChatMessage {
  id: string;
  message: string;
  isBot: boolean;
  timestamp: Date;
  isStreaming?: boolean;
}

export default function Chatbot() {
  const ref = useRef(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      message: "Hello! I'm Shahan's AI assistant. I can tell you about his 20+ years of engineering experience, major projects across the Gulf region, technical skills, and professional achievements. What would you like to know?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const { toast } = useToast();

  const chatMutation = useMutation({
    mutationFn: async (message: string) => {
      const response = await apiRequest("POST", "/api/chatbot", { message });
      return await response.json();
    },
    onSuccess: (data: any) => {
      setIsTyping(false);
      const messageId = Date.now().toString();
      const fullMessage = data.response || "No response received";
      
      // Add empty message first
      const botMessage: ChatMessage = {
        id: messageId,
        message: "",
        isBot: true,
        timestamp: new Date(),
        isStreaming: true,
      };
      setMessages(prev => [...prev, botMessage]);
      setStreamingMessageId(messageId);
      
      // Stream the message character by character
      let currentIndex = 0;
      const streamInterval = setInterval(() => {
        if (currentIndex < fullMessage.length) {
          const currentMessage = fullMessage.substring(0, currentIndex + 1);
          setMessages(prev => prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, message: currentMessage }
              : msg
          ));
          currentIndex++;
        } else {
          // Streaming complete
          setMessages(prev => prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, isStreaming: false }
              : msg
          ));
          setStreamingMessageId(null);
          clearInterval(streamInterval);
        }
      }, 30); // Adjust speed here (lower = faster)
    },
    onError: (error: any) => {
      setIsTyping(false);
      toast({
        title: "Connection Error",
        description: "Failed to get response. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim() || chatMutation.isPending) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      message: inputMessage,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);
    chatMutation.mutate(inputMessage);
    setInputMessage("");
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);
  
  useEffect(() => {
    // Force scroll during streaming
    if (streamingMessageId) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, streamingMessageId]);

  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: 80 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/40 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 30, 0],
            opacity: [0.2, 1, 0.2],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );

  const NeuralNetwork = () => (
    <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">
      <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <defs>
          <pattern id="neural-grid" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
            <motion.circle
              cx="5" cy="5" r="0.5" fill="currentColor"
              animate={{ r: [0.5, 1, 0.5], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <motion.path
              d="M5,0 L5,10 M0,5 L10,5"
              stroke="currentColor"
              strokeWidth="0.2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: [0, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#neural-grid)" />
      </svg>
    </div>
  );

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
        <FloatingParticles />
        <NeuralNetwork />

        {/* Animated background orbs */}
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)"
          }}
          animate={{
            scale: [1, 1.3, 1],
            rotate: 360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        
        <motion.div
          className="absolute -bottom-1/4 -left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(251,191,36,0.15) 0%, transparent 70%)"
          }}
          animate={{
            scale: [1.3, 1, 1.3],
            rotate: -360,
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />

        <div className="max-w-6xl mx-auto px-6 relative z-10 h-full">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-8"
          >
            <motion.h1 
              className="font-display font-black text-4xl md:text-6xl lg:text-7xl mb-6"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              AI <span className="gradient-text">Assistant</span>
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Ask me anything about Shahan's engineering expertise, project experience, and professional background
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-gradient-to-br from-card via-card/90 to-muted/20 rounded-2xl border border-border backdrop-blur-sm overflow-hidden shadow-xl mx-auto"
            style={{ 
              width: "min(400px, 90vw)", 
              height: "min(600px, 85vh)", 
              minHeight: "500px" 
            }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 p-6 border-b border-border/50">
              <div className="flex items-center gap-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-2xl flex items-center justify-center relative overflow-hidden"
                >
                  <Brain className="w-6 h-6 text-white z-10" />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-secondary to-primary"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                </motion.div>
                <div>
                  <h3 className="font-bold text-xl gradient-text">Shahan's AI Assistant</h3>
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="w-2 h-2 bg-green-500 rounded-full"
                    />
                    <span className="text-sm text-muted-foreground">Online & Ready</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 scroll-smooth" style={{ height: "calc(100% - 140px)", fontSize: "15px" }}>
              <AnimatePresence>
                {messages.map((msg, index) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 30, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -30, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className={`flex ${msg.isBot ? "justify-start" : "justify-end"} relative`}
                    data-testid={`message-${msg.isBot ? 'bot' : 'user'}-${index}`}
                  >
                    <div className={`flex items-start gap-2 max-w-[85%] ${msg.isBot ? "flex-row" : "flex-row-reverse"}`}>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                        className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          msg.isBot 
                            ? "bg-gradient-to-r from-primary to-secondary" 
                            : "bg-gradient-to-r from-secondary to-primary"
                        } relative overflow-hidden`}
                      >
                        {msg.isBot ? (
                          <Bot className="w-4 h-4 text-white z-10" />
                        ) : (
                          <User className="w-4 h-4 text-white z-10" />
                        )}
                        
                        {/* Animated shine effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                            delay: msg.isBot ? 0 : 1.5
                          }}
                        />
                      </motion.div>
                      
                      <motion.div
                        whileHover={{ scale: 1.02, y: -2 }}
                        className={`p-3 rounded-xl relative overflow-hidden ${
                          msg.isBot
                            ? "bg-gradient-to-br from-muted/50 via-muted/30 to-accent/20 border border-border/50"
                            : "bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/20 border border-primary/30"
                        } backdrop-blur-sm shadow-lg`}
                      >
                        {/* Particle effects for bot messages */}
                        {msg.isBot && (
                          <div className="absolute inset-0 overflow-hidden pointer-events-none">
                            {Array.from({ length: 8 }).map((_, i) => (
                              <motion.div
                                key={i}
                                className="absolute w-1 h-1 bg-primary/50 rounded-full"
                                style={{
                                  left: `${Math.random() * 100}%`,
                                  top: `${Math.random() * 100}%`,
                                }}
                                animate={{
                                  y: [0, -10, 0],
                                  opacity: [0.3, 1, 0.3],
                                  scale: [0.5, 1, 0.5],
                                }}
                                transition={{
                                  duration: 2 + Math.random(),
                                  repeat: Infinity,
                                  delay: Math.random() * 2,
                                }}
                              />
                            ))}
                          </div>
                        )}
                        
                        <p className="text-foreground leading-relaxed relative z-10 text-sm md:text-base">
                          {msg.message}
                          {msg.isStreaming && (
                            <motion.span
                              animate={{ opacity: [1, 0, 1] }}
                              transition={{ duration: 0.8, repeat: Infinity }}
                              className="inline-block w-1.5 h-4 bg-primary ml-1 rounded-sm"
                            />
                          )}
                        </p>
                        <div className={`text-xs mt-1 ${msg.isBot ? "text-muted-foreground" : "text-primary/70"} relative z-10`}>
                          {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              <AnimatePresence>
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    className="flex justify-start"
                  >
                    <div className="flex items-start gap-3">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center"
                      >
                        <Cpu className="w-4 h-4 text-white" />
                      </motion.div>
                      <div className="bg-gradient-to-br from-muted/50 via-muted/30 to-accent/20 p-3 rounded-xl border border-border/50 backdrop-blur-sm">
                        <div className="flex items-center gap-2">
                          <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                            className="w-1.5 h-1.5 bg-primary rounded-full"
                          />
                          <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                            className="w-1.5 h-1.5 bg-primary rounded-full"
                          />
                          <motion.div
                            animate={{ scale: [1, 1.3, 1] }}
                            transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                            className="w-1.5 h-1.5 bg-primary rounded-full"
                          />
                          <span className="text-sm text-muted-foreground ml-2">Thinking...</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border/50 bg-gradient-to-r from-background/80 via-background/90 to-background/80 backdrop-blur-sm">
              <form onSubmit={handleSendMessage} className="flex gap-3">
                <div className="flex-1 relative">
                  <Input
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    placeholder="Ask me about Shahan's experience, projects, technical skills, or career achievements..."
                    className="bg-background/60 border-border focus:border-primary backdrop-blur-sm h-12 pr-12 text-foreground placeholder:text-muted-foreground/80 font-medium text-sm md:text-base"
                    disabled={chatMutation.isPending || streamingMessageId !== null}
                    data-testid="chatbot-input"
                  />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2"
                  >
                    <Sparkles className="w-5 h-5 text-primary/50" />
                  </motion.div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    type="submit"
                    size="lg"
                    disabled={!inputMessage.trim() || chatMutation.isPending || streamingMessageId !== null}
                    className="bg-gradient-to-r from-primary via-secondary to-primary text-white font-semibold hover:opacity-90 h-11 px-5 relative overflow-hidden group"
                    data-testid="chatbot-send"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="relative z-10 flex items-center gap-2">
                      {chatMutation.isPending ? (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Zap className="w-5 h-5" />
                        </motion.div>
                      ) : (
                        <Send className="w-5 h-5" />
                      )}
                    </div>
                  </Button>
                </motion.div>
              </form>
            </div>
          </motion.div>
        </div>
      </motion.section>
      
      <Footer />
    </div>
  );
}