import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MessageSquare, Plus } from 'react-feather';

const BASE_API_URL = 'http://localhost:3001';

const Sidebar = () => {
  const [sessions, setSessions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Step 3.1: Session History Retrieval
  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${BASE_API_URL}/api/sessions`);
      const data = await response.json();
      setSessions(data);
    } catch (error) {
      console.error('Failed to fetch sessions:', error);
      // Fallback in case the backend is not running
      setSessions([
        { id: 'sess001', title: 'Q1 Sales Analysis (Mock)' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 3.2: New Chat Flow
  const handleNewChat = async () => {
    try {
      // 1. Call the backend's /api/new-chat to get a new sessionId
      const response = await fetch(`${BASE_API_URL}/api/new-chat`);
      const data = await response.json();
      const { sessionId } = data;

      // 2. Add the new session placeholder to the list (optional, but good UX)
      // fetchSessions(); // uncomment if using real DB
      
      // 3. Use useNavigate to redirect the user
      navigate(`/chat/${sessionId}`);

    } catch (error) {
      console.error('Failed to start new chat:', error);
      alert('Could not start a new chat session. Ensure the backend is running.');
    }
  };

  return (
    <div className="w-64 flex flex-col bg-gray-900 text-white min-h-screen">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold">Simple Chat App</h1>
      </div>
      
      {/* New Chat Button */}
      <div className="p-4">
        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center p-3 text-lg bg-green-600 hover:bg-green-700 rounded-lg transition-colors duration-150 font-semibold"
        >
          <Plus size={18} className="mr-2" /> New Chat
        </button>
      </div>

      {/* Session History List */}
      <nav className="flex-1 overflow-y-auto p-2">
        {isLoading ? (
          <p className="p-2 text-gray-400 text-sm">Loading sessions...</p>
        ) : (
          sessions.map((session) => (
            <NavLink
              key={session.id}
              to={`/chat/${session.id}`}
              className={({ isActive }) =>
                `flex items-center p-3 my-1 rounded-lg text-sm transition-colors duration-150 ${
                  isActive
                    ? 'bg-gray-700 text-white font-semibold'
                    : 'text-gray-300 hover:bg-gray-800'
                }`
              }
            >
              <MessageSquare size={16} className="mr-3" />
              <span className="truncate">{session.title}</span>
            </NavLink>
          ))
        )}
      </nav>
      
      {/* Simple Footer/Info */}
      <div className="p-4 border-t border-gray-700 text-xs text-gray-500">
        <p>Built with React & Tailwind CSS</p>
      </div>
    </div>
  );
};

export default Sidebar;