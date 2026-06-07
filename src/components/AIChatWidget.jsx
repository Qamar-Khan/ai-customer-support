import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaComments, FaTimes, FaPaperPlane } from 'react-icons/fa';

const AIChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: 'Hi! I am your AI assistant. How can I help you today?',
    },
  ]);

  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleChat = () => setOpen(!open);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      // Future API integration:
      // const res = await fetch('/api/chat', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ messages: updatedMessages }),
      // });

      // const data = await res.json();

      // Mock response for now
      const botReply = {
        role: 'bot',
        text: "I'm processing your request using AI automation workflow...",
      };

      setTimeout(() => {
        setMessages([...updatedMessages, botReply]);
        setLoading(false);
      }, 900);

    } catch (err) {
      setMessages([
        ...updatedMessages,
        { role: 'bot', text: 'Error connecting to AI service.' },
      ]);
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg z-50"
      >
        {open ? <FaTimes /> : <FaComments />}
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-20 right-6 w-80 md:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >

            {/* Header */}
            <div className="bg-blue-600 text-white p-3 font-semibold">
              AI Assistant
            </div>

            {/* Messages */}
            <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-80 bg-slate-50">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`text-sm p-2 rounded-lg max-w-[80%] ${
                    msg.role === 'user'
                      ? 'ml-auto bg-blue-600 text-white'
                      : 'bg-white border text-slate-700'
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {loading && (
                <div className="text-xs text-slate-500">AI is typing...</div>
              )}
            </div>

            {/* Input */}
            <div className="p-2 border-t flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={handleSend}
                className="bg-blue-600 hover:bg-blue-700 text-white px-3 rounded-lg"
              >
                <FaPaperPlane />
              </button>
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatWidget;