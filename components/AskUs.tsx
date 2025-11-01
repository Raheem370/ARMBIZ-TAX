import React, { useState, useRef, useEffect } from 'react';
import type { ChatMessage } from '../types';
import { askGemini } from '../services/geminiService';

const UserMessage: React.FC<{ text: string }> = ({ text }) => (
  <div className="flex justify-end mb-4">
    <div className="bg-sky-600 text-white rounded-lg py-2 px-4 max-w-xs lg:max-w-md">
      {text}
    </div>
  </div>
);

const ModelMessage: React.FC<{ text: string, isLoading: boolean }> = ({ text, isLoading }) => (
  <div className="flex justify-start mb-4">
    <div className="bg-slate-200 text-slate-800 rounded-lg py-2 px-4 max-w-xs lg:max-w-md">
      {isLoading ? (
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
          <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
        </div>
      ) : (
        text
      )}
    </div>
  </div>
);

const AskUs: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm a helpful AI assistant from ARMBIZ TAX. How can I assist you with your general tax questions today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatContainerRef.current?.scrollTo({ top: chatContainerRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const responseText = await askGemini(input, messages);
      const modelMessage: ChatMessage = { role: 'model', text: responseText };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      const errorMessage: ChatMessage = { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="ask-us" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold text-slate-900">Ask a Virtual Expert</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Have a quick question? Get instant, general guidance from our AI-powered tax assistant.
          </p>
        </div>
        <div className="max-w-3xl mx-auto bg-slate-50 rounded-xl shadow-lg border border-slate-200">
          <div ref={chatContainerRef} className="h-96 overflow-y-auto p-6">
            {messages.map((msg, index) =>
              msg.role === 'user' ? (
                <UserMessage key={index} text={msg.text} />
              ) : (
                <ModelMessage key={index} text={msg.text} isLoading={false}/>
              )
            )}
            {isLoading && <ModelMessage text="" isLoading={true} />}
          </div>
          <div className="p-4 border-t border-slate-200">
            <form onSubmit={handleSubmit} className="flex items-center space-x-4">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question here..."
                className="flex-grow w-full px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                disabled={isLoading}
              />
              <button type="submit" disabled={isLoading || !input.trim()} className="bg-sky-600 text-white rounded-lg p-2 hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AskUs;