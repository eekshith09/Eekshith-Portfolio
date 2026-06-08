import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageCircle, X, Send, Bot, User, Loader2 } from "lucide-react";
import Markdown from "react-markdown";

export default function JarvisAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "Hello! I am JARVIS, Eekshith's AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setIsLoading(true);

    try {
      
      const response = await fetch("https://eekshith-portfolio.onrender.com/api/chat-jarvis"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        // backend may return { error: "..." }
        const backendError = typeof data.error === "string" ? data.error : "Unknown server error";
        throw new Error(backendError);
      }

      if (data.error) throw new Error(data.error);
      if (!data.text) throw new Error("JARVIS returned no text.");

      setMessages(prev => [...prev, { role: "bot", text: data.text }]);
    } catch (error) {
      console.error("Chat Error:", error);
      const msg = error instanceof Error ? error.message : "Unknown error";
      setMessages(prev => [...prev, { role: "bot", text: `JARVIS error: ${msg}` }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 no-print">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-80 sm:w-96 h-[500px] bg-white shadow-2xl doodle-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-clay text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Bot size={20} />
                <span className="font-display font-bold">JARVIS Assistant</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:scale-110 transition-transform">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream/50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`flex gap-2 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    <div className={`p-2 rounded-full h-fit ${msg.role === "user" ? "bg-clay text-white" : "bg-sage text-white"}`}>
                      {msg.role === "user" ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm shadow-sm ${msg.role === "user" ? "bg-clay text-white rounded-tr-none" : "bg-white text-ink rounded-tl-none border border-ink/5"}`}>
                      <div className="markdown-body prose prose-sm max-w-none">
                        <Markdown>{msg.text}</Markdown>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-2 items-center bg-white p-3 rounded-2xl shadow-sm border border-ink/5">
                    <Loader2 size={16} className="animate-spin text-sage" />
                    <span className="text-xs text-ink/60 font-mono">JARVIS is thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 bg-white border-t border-ink/5 flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask JARVIS about Eekshith..."
                className="flex-1 px-4 py-2 bg-ivory rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-clay/50"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading}
                className="p-2 bg-clay text-white rounded-full hover:scale-110 transition-transform disabled:opacity-50"
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="p-4 bg-clay text-white rounded-full shadow-2xl doodle-border flex items-center gap-2"
      >
        <MessageCircle size={24} />
        {!isOpen && <span className="font-display font-bold hidden sm:inline">Ask JARVIS</span>}
      </motion.button>
    </div>
  );
}


