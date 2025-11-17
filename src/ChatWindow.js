import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ChatInput from './ChatInput';
import TableResponse from './TableResponse';

const BASE_API_URL = 'http://localhost:3001';

const ChatMessage = ({ message }) => (
  <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
    <div
      className={`max-w-3xl p-4 rounded-xl shadow-md ${
        message.role === 'user'
          ? 'bg-blue-600 text-white rounded-br-none'
          : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-200 rounded-tl-none'
      }`}
    >
      <p className="whitespace-pre-wrap">{message.content}</p>
      {/* Render structured data if available in the message object */}
      {message.structuredData && <TableResponse structuredData={message.structuredData} />}
    </div>
  </div>
);

const ChatWindow = () => {
  // Step 3.3: Get sessionId from URL
  const { sessionId } = useParams();
  const [conversation, setConversation] = useState([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);

  // Effect to load conversation history when the sessionId changes
  useEffect(() => {
    // Reset conversation and state when switching sessions
    setConversation([]); 
    setIsLoadingHistory(true);
    fetchConversationHistory(sessionId);
  }, [sessionId]);

  // Step 3.3 (Part 1): Load Conversation History
  const fetchConversationHistory = async (id) => {
    try {
      const response = await fetch(`${BASE_API_URL}/api/session/${id}`);
      if (response.ok) {
        const history = await response.json();
        setConversation(history);
      } else {
        // Handle case where session ID is valid but no history found (e.g., a new chat)
        setConversation([{ role: 'assistant', content: `Session ${id} loaded. Start your conversation now!` }]);
      }
    } catch (error) {
      console.error('Failed to load session history:', error);
      setConversation([{ role: 'assistant', content: 'Error loading conversation. Check backend connection.' }]);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Step 3.3 (Part 2): Handle Chat Interaction
  const handleSendMessage = async (userQuestion) => {
    // 1. Add user message to the local state immediately
    const userMessage = { role: 'user', content: userQuestion };
    setConversation(prev => [...prev, userMessage]);
    setIsProcessing(true);

    try {
      // 2. Send POST request to /api/chat/:id
      const response = await fetch(`${BASE_API_URL}/api/chat/${sessionId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ question: userQuestion }),
      });
      
      const assistantResponse = await response.json();

      // 3. Receive response and update conversation state
      setConversation(prev => [...prev, assistantResponse]);

    } catch (error) {
      console.error('Error sending message:', error);
      // Append an error message for user visibility
      setConversation(prev => [...prev, { role: 'assistant', content: 'An error occurred while fetching the response.' }]);
    } finally {
      setIsProcessing(false);
    }
  };

  // Note: Add logic here to scroll to the bottom of the chat window
  // e.g., using a ref and useEffect

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {isLoadingHistory ? (
          <p className="text-center text-gray-500 dark:text-gray-400">Loading conversation...</p>
        ) : (
          conversation.map((msg, index) => <ChatMessage key={index} message={msg} />)
        )}
        {/* Placeholder for "typing" indicator */}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="max-w-xs p-3 rounded-xl bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded-tl-none italic">
              AI is typing...
            </div>
          </div>
        )}
      </div>
      
      {/* Chat Input Area */}
      <ChatInput onSendMessage={handleSendMessage} isProcessing={isProcessing} />
    </div>
  );
};

export default ChatWindow;