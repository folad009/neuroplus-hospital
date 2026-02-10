import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Loader2, Sparkles, ThumbsUp, ThumbsDown, Trash2 } from 'lucide-react';
import { Chat, GenerateContentResponse, Content } from "@google/genai";
import { createChatSession } from '../services/geminiService';
import { ChatMessage, BookingDetails } from '../types';

const STORAGE_KEY = 'neuroplus_chat_history';

export const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  
  // Initialize messages from local storage or default
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          console.error("Failed to parse chat history", e);
        }
      }
    }
    return [{ role: 'model', text: 'Hello! I am NeuroBot. How can I support your mental well-being today?' }];
  });

  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  // Use a ref to persist the chat session across renders
  const chatSessionRef = useRef<Chat | null>(null);

  // Focus management
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Listen for booking confirmation
  useEffect(() => {
    const handleBooking = (e: Event) => {
      const customEvent = e as CustomEvent<BookingDetails>;
      const details = customEvent.detail;
      
      const confirmText = `I see you've booked a ${details.service} for ${details.date} at ${details.time}. That's a great step! Is there anything specific you'd like to know about preparing for your visit or what to expect?`;
      
      const confirmMsg: ChatMessage = {
        role: 'model',
        text: confirmText,
        feedback: undefined
      };

      setMessages(prev => [...prev, confirmMsg]);
      setIsOpen(true); // Automatically open the chat
      
      // Update the chat session history context if it exists
      if (chatSessionRef.current) {
        // We can't easily inject into history without recreating, but sending a hidden user prompt or just assuming context carries via UI is fine. 
        // For accurate context, ideally we send this to the model as a system event, but for this UI-first approach, 
        // we just display the message and let the next user interaction carry the context naturally.
      }
    };

    window.addEventListener('booking-confirmed', handleBooking);
    return () => window.removeEventListener('booking-confirmed', handleBooking);
  }, []);

  // Initialize chat session (restore history if exists)
  useEffect(() => {
    if (!chatSessionRef.current) {
      try {
        // Map messages to Gemini Content format for history restoration
        const history: Content[] = messages
          .filter(m => !m.isError)
          .map(m => ({
            role: m.role,
            parts: [{ text: m.text }]
          }));

        chatSessionRef.current = createChatSession(history);
      } catch (error) {
        console.error("Failed to initialize chat session", error);
      }
    }
  }, []);

  // Save to local storage whenever messages change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || !chatSessionRef.current) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const result = await chatSessionRef.current.sendMessageStream({ message: userMessage });
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: "" }]); 

      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
            fullResponse += c.text;
            setMessages(prev => {
                const newMessages = [...prev];
                const lastMsg = newMessages[newMessages.length - 1];
                lastMsg.text = fullResponse;
                return newMessages;
            });
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I apologize, but I'm having trouble connecting right now. Please try again later.", isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFeedback = (index: number, type: 'up' | 'down') => {
    setMessages(prev => prev.map((msg, i) => {
      if (i === index) {
        const newFeedback = msg.feedback === type ? undefined : type;
        return { ...msg, feedback: newFeedback };
      }
      return msg;
    }));
  };

  const handleClearChat = () => {
    const initialMsg: ChatMessage = { role: 'model', text: 'Hello! I am NeuroBot. How can I support your mental well-being today?' };
    setMessages([initialMsg]);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([initialMsg]));
    
    try {
      chatSessionRef.current = createChatSession([{
         role: 'model',
         parts: [{ text: initialMsg.text }]
      }]);
    } catch (e) {
      console.error("Failed to reset chat session", e);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div 
          role="dialog" 
          aria-label="NeuroPlus Chat Assistant"
          className="bg-white w-full sm:w-96 h-[500px] rounded-2xl shadow-2xl flex flex-col mb-4 border border-slate-200 overflow-hidden animate-fade-in-up"
        >
          {/* Header */}
          <div className="bg-teal-800 p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-2">
              <div className="bg-teal-600 p-1.5 rounded-full">
                <Sparkles size={16} className="text-white" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">NeuroPlus Assistant</h3>
                <p className="text-xs text-teal-200">Always here to listen</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button 
                onClick={handleClearChat} 
                className="hover:bg-teal-700 p-1.5 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
                title="Clear Chat History"
                aria-label="Clear chat history"
              >
                <Trash2 size={18} aria-hidden="true" />
              </button>
              <button 
                onClick={() => setIsOpen(false)} 
                className="hover:bg-teal-700 p-1 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-teal-400"
                aria-label="Close chat"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50" aria-live="polite" aria-atomic="false">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div 
                  className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-teal-700 text-white rounded-br-none' 
                      : 'bg-white text-slate-800 shadow-sm border border-slate-200 rounded-bl-none'
                  } ${msg.isError ? 'bg-red-50 text-red-700 border-red-200' : ''}`}
                >
                  {msg.text}
                </div>
                
                {/* Feedback Buttons for Model Messages */}
                {msg.role === 'model' && !msg.isError && (
                  <div className="flex gap-2 mt-1 ml-1">
                    <button 
                      onClick={() => handleFeedback(idx, 'up')}
                      className={`p-1 rounded hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 ${msg.feedback === 'up' ? 'text-green-700' : 'text-slate-500'}`}
                      title="Helpful"
                      aria-label="Rate helpful"
                      aria-pressed={msg.feedback === 'up'}
                    >
                      <ThumbsUp size={14} className={msg.feedback === 'up' ? 'fill-current' : ''} aria-hidden="true" />
                    </button>
                    <button 
                      onClick={() => handleFeedback(idx, 'down')}
                      className={`p-1 rounded hover:bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-teal-500 ${msg.feedback === 'down' ? 'text-red-600' : 'text-slate-500'}`}
                      title="Not helpful"
                      aria-label="Rate not helpful"
                      aria-pressed={msg.feedback === 'down'}
                    >
                      <ThumbsDown size={14} className={msg.feedback === 'down' ? 'fill-current' : ''} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-bl-none shadow-sm border border-slate-200">
                  <Loader2 size={16} className="animate-spin text-teal-700" aria-label="Bot is typing..." />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-slate-100">
            <div className="flex gap-2 items-center bg-slate-100 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-teal-600 transition-all border border-transparent focus-within:border-teal-600">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type a message..."
                aria-label="Type a message to the assistant"
                className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder-slate-500"
                disabled={isLoading}
              />
              <button 
                onClick={handleSend} 
                disabled={isLoading || !input.trim()}
                className="text-teal-700 hover:text-teal-900 disabled:opacity-50 transition-colors p-1 focus:outline-none focus:ring-2 focus:ring-teal-600 rounded-full"
                aria-label="Send message"
              >
                <Send size={18} aria-hidden="true" />
              </button>
            </div>
            <div className="text-center mt-2">
                <p className="text-[10px] text-slate-500">AI can make mistakes. In emergencies, call 911.</p>
            </div>
          </div>
        </div>
      )}

      <button
        ref={triggerRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat assistant" : "Open chat assistant"}
        className={`${isOpen ? 'rotate-90 scale-0 opacity-0' : 'scale-100 opacity-100'} transition-all duration-300 absolute bottom-0 right-0 bg-teal-700 hover:bg-teal-800 text-white p-4 rounded-full shadow-lg flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-700`}
      >
        <MessageCircle size={28} aria-hidden="true" />
      </button>

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-hidden="true"
        tabIndex={-1}
        className={`${!isOpen ? '-rotate-90 scale-0 opacity-0' : 'scale-100 opacity-100'} transition-all duration-300 bg-teal-800 hover:bg-teal-900 text-white p-4 rounded-full shadow-lg flex items-center justify-center`}
      >
        <X size={28} />
      </button>
    </div>
  );
};