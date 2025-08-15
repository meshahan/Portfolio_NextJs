import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, X, MessageCircle, Zap, Cpu } from "lucide-react";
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

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      message: "Hi I am Engineer Shahan Nafees AI Assistant how can I help you?",
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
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
      }, 30);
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
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);
  
  useEffect(() => {
    if (streamingMessageId && isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, streamingMessageId, isOpen]);

  return (
    <>
      {/* Floating Chat Button */}
      <motion.div
        className="fixed bottom-6 right-6 z-50"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: "spring", stiffness: 200 }}
      >
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg hover:shadow-xl flex items-center justify-center relative overflow-hidden group"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          data-testid="floating-chatbot-button"
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
          <div className="relative z-10">
            {isOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <MessageCircle className="w-6 h-6 text-white" />
            )}
          </div>
          
          {/* Pulse animation */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.8, 0, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            transition={{ duration: 0.3, type: "spring", stiffness: 200 }}
            className="fixed bottom-24 right-6 z-50"
            style={{ 
              width: "min(400px, calc(100vw - 48px))", 
              height: "min(600px, calc(100vh - 120px))" 
            }}
          >
            <div className="bg-gradient-to-br from-card via-card/90 to-muted/20 rounded-2xl border border-border backdrop-blur-sm overflow-hidden shadow-xl h-full flex flex-col">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-primary/20 p-4 border-b border-border/50">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-xl flex items-center justify-center relative overflow-hidden"
                  >
                    <Bot className="w-5 h-5 text-white z-10" />
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-secondary to-primary"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-lg gradient-text">Shahan's AI Assistant</h3>
                    <div className="flex items-center gap-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-2 h-2 bg-green-500 rounded-full"
                      />
                      <span className="text-xs text-muted-foreground">Online & Ready</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-4 scroll-smooth" style={{ fontSize: "14px" }}>
                <AnimatePresence>
                  {messages.map((msg, index) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.9 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className={`flex ${msg.isBot ? "justify-start" : "justify-end"} relative`}
                      data-testid={`message-${msg.isBot ? 'bot' : 'user'}-${index}`}
                    >
                      <div className={`flex items-start gap-2 max-w-[85%] ${msg.isBot ? "flex-row" : "flex-row-reverse"}`}>
                        <motion.div
                          whileHover={{ scale: 1.1 }}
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
                        </motion.div>
                        
                        <motion.div
                          whileHover={{ scale: 1.02, y: -1 }}
                          className={`p-3 rounded-xl relative overflow-hidden ${
                            msg.isBot
                              ? "bg-gradient-to-br from-muted/50 via-muted/30 to-accent/20 border border-border/50"
                              : "bg-gradient-to-br from-primary/20 via-secondary/20 to-primary/20 border border-primary/30"
                          } backdrop-blur-sm shadow-sm`}
                        >
                          <p className="text-foreground leading-relaxed relative z-10 text-sm">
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
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-start gap-2">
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
                      placeholder="Ask me about Shahan's experience, projects, technical skills..."
                      className="bg-background/60 border-border focus:border-primary backdrop-blur-sm h-12 pr-12 text-foreground placeholder:text-black dark:placeholder:text-white font-medium text-sm"
                      disabled={chatMutation.isPending || streamingMessageId !== null}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck="false"
                      data-form-type="other"
                      data-testid="chatbot-input"
                    />
                  </div>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      type="submit"
                      size="lg"
                      disabled={!inputMessage.trim() || chatMutation.isPending || streamingMessageId !== null}
                      className="bg-gradient-to-r from-primary via-secondary to-primary text-white font-semibold hover:opacity-90 h-12 px-5 relative overflow-hidden group"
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}