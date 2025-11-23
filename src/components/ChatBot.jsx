import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Calendar, Cpu } from 'lucide-react';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [showServiceButtons, setShowServiceButtons] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Initial greeting when chat opens
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const greetingMessage = {
        id: 'greeting',
        content: "👋 Hi, I'm SamysAI! I can answer your questions about our services. What would you like to know?",
        role: 'assistant',
        timestamp: new Date(),
        showServiceButtons: true,
      };
      setMessages([greetingMessage]);
      setShowServiceButtons(true);
    }
  }, [isOpen, messages.length]);

  const services = [
    'AI Automation',
    'Cold Email Outreach', 
    'LinkedIn Outreach',
    'CRM Auto-Sync',
    'Web Development',
    'Content Creation'
  ];

  const handleServiceClick = (service) => {
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: service,
      role: 'user',
      timestamp: new Date(),
    };

    // Add assistant response
    const assistantMessage = {
      id: (Date.now() + 1).toString(),
      content: "✨ Interesting! That sounds like something our AI automation could streamline for you. Our team would be the best to walk you through the possibilities.",
      role: 'assistant',
      timestamp: new Date(),
      showCalendlyButton: true,
    };

    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setShowServiceButtons(false);
  };

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      content: inputValue.trim(),
      role: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Simple response with Calendly encouragement
    setTimeout(() => {
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        content: "Thanks for your message! I'd love to connect you with our team who can give you detailed information tailored to your specific needs. The best way to get personalized answers is through a quick consultation.",
        role: 'assistant',
        timestamp: new Date(),
        showCalendlyButton: true,
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const ServiceButtons = () => (
    <div className="grid grid-cols-2 gap-2 mt-3">
      {services.map((service, index) => (
        <button
          key={service}
          onClick={() => handleServiceClick(service)}
          className="text-xs bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/40 hover:to-purple-600/40 border border-white/20 hover:border-blue-400/50 text-white px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 backdrop-blur-sm"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          {service}
        </button>
      ))}
    </div>
  );

  return (
    <>
      {/* Chat Widget */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Chat Window */}
        <div className={`absolute bottom-16 right-0 w-80 sm:w-96 transition-all duration-500 ease-in-out transform ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
        }`}>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm border-b border-white/10 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Cpu className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">SamysAI</h3>
                    <p className="text-xs text-green-300 flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                      Online now
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200 group"
                >
                  <X className="w-5 h-5 text-gray-300 hover:text-white group-hover:rotate-90 transition-all duration-200" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="h-80 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-900/50 to-black/50 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg'
                      : 'bg-white/10 backdrop-blur-sm border border-white/20 text-gray-100 shadow-lg'
                  }`}>
                    <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                    
                    {/* Service Buttons */}
                    {message.showServiceButtons && (
                      <ServiceButtons />
                    )}
                    
                    {/* Calendly Button */}
                    {message.showCalendlyButton && (
                      <div className="mt-3 flex justify-center">
                        <a
                          href="https://calendly.com/mianshamaz666/clients"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-4 py-2 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-green-500/25"
                        >
                          <Calendar className="w-3 h-3" />
                          <span>Book a Call</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="flex items-center space-x-3">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent transition-all duration-200 text-sm"
                />
                <button
                  onClick={sendMessage}
                  disabled={!inputValue.trim()}
                  className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed rounded-full transition-all duration-200 hover:scale-105 disabled:hover:scale-100 shadow-lg hover:shadow-blue-500/25"
                >
                  <Send className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group ${
            isOpen ? 'rotate-180' : 'rotate-0'
          }`}
        >
          {isOpen ? (
            <X className="w-7 h-7 text-white group-hover:rotate-90 transition-transform duration-200" />
          ) : (
            <>
              <MessageCircle className="w-7 h-7 text-white" />
              {/* Notification pulse */}
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </>
          )}
        </button>
      </div>
    </>
  );
};

export default ChatBot;