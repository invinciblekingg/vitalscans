"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Heart, BrainCircuit } from "lucide-react";

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: "Hi there! I'm VitalSense AI. How are you feeling today?", isBot: true },
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;

        // Add user message
        setMessages((prev) => [...prev, { text: input, isBot: false }]);
        setInput("");

        // Simulate AI response
        setTimeout(() => {
            const botResponse = getBotResponse(input);
            setMessages((prev) => [...prev, { text: botResponse, isBot: true }]);
        }, 1000);
    };

    const getBotResponse = (msg: string) => {
        const lower = msg.toLowerCase();
        if (lower.includes("stress") || lower.includes("anxious")) {
            return "I hear you. Stress can be overwhelming. Try taking a deep breath right now. Inhale for 4 seconds, hold for 4, and exhale for 6. How is that?";
        }
        if (lower.includes("sleep") || lower.includes("tired")) {
            return "Good sleep is crucial. Try to avoid screens an hour before bed and keep your room cool and dark. Maybe a short meditation might help tonight?";
        }
        return "Thank you for sharing. Remember, taking things one step at a time is key. Is there anything specific on your mind?";
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className={`fixed bottom-6 right-6 p-4 rounded-full bg-primary text-white shadow-xl shadow-primary/30 transition-transform hover:scale-110 z-50 ${isOpen ? 'scale-0 opacity-0' : 'scale-100 opacity-100'}`}
            >
                <MessageSquare size={24} />
            </button>

            <div
                className={`fixed bottom-6 right-6 w-[350px] max-h-[500px] bg-background/95 backdrop-blur-xl border border-glass-border dark:border-glass-border-dark rounded-2xl shadow-2xl z-50 flex flex-col transition-all duration-300 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-glass-border dark:border-glass-border-dark bg-primary/5 rounded-t-2xl">
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary relative">
                            <BrainCircuit size={18} />
                            <div className="absolute top-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-background"></div>
                        </div>
                        <div>
                            <h4 className="font-semibold text-sm">Wellness Companion</h4>
                            <p className="text-xs text-foreground/60">Always here to listen</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-foreground/50 hover:text-foreground">
                        <X size={20} />
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 p-4 overflow-y-auto min-h-[300px] flex flex-col gap-3">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                            <div className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${msg.isBot ? "bg-glass-border dark:bg-glass-border-dark text-foreground rounded-tl-none" : "bg-primary text-white rounded-tr-none"}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="p-3 border-t border-glass-border dark:border-glass-border-dark flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        placeholder="Type your feeling..."
                        className="flex-1 bg-transparent border border-glass-border dark:border-glass-border-dark rounded-full px-4 py-2 text-sm outline-none focus:border-primary transition-colors"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim()}
                        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark transition-colors shrink-0"
                    >
                        <Send size={16} className="ml-0.5" />
                    </button>
                </div>
            </div>
        </>
    );
}
