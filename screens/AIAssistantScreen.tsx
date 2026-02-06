import React, { useState } from 'react';
import { SafetyCard } from '../SafetyCard';
import { ChevronLeft, Mic, Send, Volume2 } from 'lucide-react';

interface AIAssistantScreenProps {
  onBack: () => void;
}

const suggestions = [
  'Check route safety',
  'Weather conditions',
  'Nearest rest stop',
  'Traffic update'
];

const conversation = [
  {
    type: 'assistant',
    message: 'Hello Alex! How can I assist you today?',
    time: '10:30 AM'
  },
  {
    type: 'user',
    message: 'How is the traffic on my usual route?',
    time: '10:31 AM'
  },
  {
    type: 'assistant',
    message: 'Your usual route has moderate traffic. Expected delay of 8 minutes. Would you like an alternative route?',
    time: '10:31 AM'
  }
];

export function AIAssistantScreen({ onBack }: AIAssistantScreenProps) {
  const [isListening, setIsListening] = useState(false);
  
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-4 mb-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-dark-gray" />
          </button>
          <div className="flex-1">
            <h2 className="font-title text-xl text-black">AI Assistant</h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 bg-accent-green rounded-full animate-pulse"></div>
              <p className="text-sm text-dark-gray">Online & Ready</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Conversation */}
      <div className="flex-1 overflow-auto px-6 py-4">
        <div className="space-y-4 mb-4">
          {conversation.map((msg, index) => (
            <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] ${msg.type === 'user' ? 'order-2' : 'order-1'}`}>
                <div className={`rounded-2xl px-4 py-3 ${
                  msg.type === 'user' 
                    ? 'bg-primary-orange text-white' 
                    : 'bg-gray-100 text-black'
                }`}>
                  <p className="text-sm leading-relaxed">{msg.message}</p>
                </div>
                <p className="text-xs text-dark-gray mt-1 px-2">{msg.time}</p>
              </div>
              {msg.type === 'assistant' && (
                <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors order-2 ml-2">
                  <Volume2 className="w-4 h-4 text-dark-gray" />
                </button>
              )}
            </div>
          ))}
        </div>
        
        {/* Suggestion Chips */}
        <div className="mb-4">
          <p className="text-xs text-dark-gray mb-3 px-1">Quick suggestions:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((suggestion, index) => (
              <button 
                key={index}
                className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm text-dark-gray hover:border-primary-orange hover:text-primary-orange transition-colors"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Voice Input */}
      {isListening && (
        <div className="px-6 py-6 bg-gradient-to-t from-orange-50 to-white">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i}
                className="w-1 bg-primary-orange rounded-full animate-pulse"
                style={{ 
                  height: `${20 + Math.random() * 20}px`,
                  animationDelay: `${i * 0.1}s` 
                }}
              ></div>
            ))}
          </div>
          <p className="text-center text-sm text-dark-gray">Listening...</p>
        </div>
      )}
      
      {/* Input Area */}
      <div className="px-6 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="flex-1 bg-gray-50 rounded-full px-4 py-3 flex items-center gap-3">
            <input 
              type="text"
              placeholder="Type your message..."
              className="flex-1 bg-transparent text-sm text-black placeholder-gray-400 focus:outline-none"
            />
            <button className="text-dark-gray hover:text-primary-orange transition-colors">
              <Send className="w-5 h-5" />
            </button>
          </div>
          <button 
            onClick={() => setIsListening(!isListening)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isListening 
                ? 'bg-primary-orange text-white scale-110' 
                : 'bg-gray-100 text-dark-gray hover:bg-gray-200'
            }`}
          >
            <Mic className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
