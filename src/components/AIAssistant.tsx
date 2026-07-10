import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, HelpCircle } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! Welcome to Anngys Cosmetics. I am your premium AI Beauty & Wholesale consultant. How can I help you today? Ask me about custom wholesale quotes, genuine product checks, or skincare/makeup routines!"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMessage: Message = { role: "user", content: trimmed };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMessage] }),
      });

      if (!response.ok) {
        throw new Error("API Network response error");
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.text || "I'm having trouble matching that product. Can you specify the brand?" }
      ]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I apologize, but I am currently experiencing connection difficulties. However, all our cosmetics are 100% authentic. Please check our **Wholesale** tab for direct bulk quotes, or click the WhatsApp button below to speak directly with our team!"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    "What are the wholesale benefits?",
    "Skincare routine for dry skin",
    "Are your cosmetics authentic?",
    "How long does delivery take?"
  ];

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-22 right-6 w-14 h-14 bg-black hover:bg-[#D4AF37] text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 z-50 cursor-pointer border border-[#EAE6DF]/10 animate-bounce"
        title="Beauty & Wholesale AI Assistant"
        id="ai-chat-toggle-btn"
      >
        <Sparkles className="h-6 w-6 text-[#D4AF37]" />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="fixed bottom-24 right-6 w-[350px] sm:w-[380px] h-[520px] bg-[#FCFBF8] border border-[#EAE6DF] shadow-2xl flex flex-col z-50 rounded-sm animate-fadeIn"
          id="ai-chat-window"
        >
          {/* Header */}
          <div className="bg-[#2D2926] text-white p-4 flex items-center justify-between border-b border-[#EAE6DF]/10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center border border-[#D4AF37]/50">
                <Sparkles className="h-4 w-4 text-[#D4AF37]" />
              </div>
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-[#FCFBF8]">Anngys AI Assistant</h3>
                <p className="text-[9px] text-[#D4AF37] tracking-wider uppercase font-semibold">Beauty & Bulk Expert • Live</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-[#6B6661] hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, index) => (
              <div 
                key={index} 
                className={`flex gap-2.5 ${m.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                {/* Avatar */}
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                  m.role === "user" ? "bg-black text-white" : "bg-[#FAF7F2] border border-[#EAE6DF] text-[#D4AF37]"
                }`}>
                  {m.role === "user" ? "U" : <Sparkles className="h-3 w-3" />}
                </div>

                {/* Bubble */}
                <div className={`max-w-[80%] rounded-sm p-3 text-xs leading-relaxed ${
                  m.role === "user" 
                    ? "bg-black text-white" 
                    : "bg-white border border-[#EAE6DF] text-[#1A1A1A]"
                }`}>
                  <p className="whitespace-pre-wrap">{m.content}</p>
                </div>
              </div>
            ))}

            {/* Loading typing state */}
            {isLoading && (
              <div className="flex gap-2.5 items-center">
                <div className="w-7 h-7 rounded-full bg-[#FAF7F2] border border-[#EAE6DF] text-[#D4AF37] flex items-center justify-center">
                  <Sparkles className="h-3 w-3 animate-spin" />
                </div>
                <div className="bg-white border border-[#EAE6DF] rounded-sm p-3 text-xs text-[#6B6661] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions panel */}
          <div className="px-4 py-2 bg-[#FAF7F2] border-t border-[#EAE6DF] flex flex-wrap gap-1.5">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[10px] font-medium text-[#6B6661] bg-white border border-[#EAE6DF] px-2.5 py-1 hover:border-[#D4AF37] hover:text-black transition-colors rounded-sm cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 border-t border-[#EAE6DF] bg-white flex gap-2"
          >
            <input
              type="text"
              placeholder="Ask anything about our beauty hub..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              className="flex-1 bg-[#F4F1EE] rounded-sm text-xs px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#D4AF37] text-black border-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="bg-black hover:bg-[#D4AF37] text-white px-3.5 py-2.5 rounded-sm transition-colors cursor-pointer flex items-center justify-center disabled:opacity-40 disabled:hover:bg-black"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
