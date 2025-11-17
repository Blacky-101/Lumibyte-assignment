import React, { useState } from 'react';
import { Send } from 'react-feather';

const ChatInput = ({ onSendMessage, isProcessing }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim() && !isProcessing) {
      onSendMessage(input.trim());
      setInput(''); // Clear input after sending
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white dark:bg-gray-800 border-t dark:border-gray-700 shadow-lg">
      <div className="flex items-center bg-gray-100 dark:bg-gray-700 rounded-xl p-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isProcessing ? "Waiting for response..." : "Ask me anything..."}
          disabled={isProcessing}
          className="flex-1 p-3 bg-transparent text-gray-800 dark:text-gray-200 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isProcessing}
          className={`p-3 rounded-full ml-2 transition-colors duration-200 ${
            !input.trim() || isProcessing
              ? 'bg-gray-300 dark:bg-gray-600 text-gray-500 cursor-not-allowed'
              : 'bg-green-600 hover:bg-green-700 text-white'
          }`}
          aria-label="Send message"
        >
          <Send size={20} />
        </button>
      </div>
    </form>
  );
};

export default ChatInput;