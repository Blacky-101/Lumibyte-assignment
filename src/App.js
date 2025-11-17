import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout'; 

// Placeholder Components (will be fleshed out later)
const LandingPage = () => (
  <div className="text-center p-20 dark:text-gray-300">
    <h1 className="text-4xl font-bold mb-4">Welcome to the Chat App</h1>
    <p className="text-lg">Select a session from the sidebar or click "New Chat" to begin.</p>
  </div>
);

const ChatWindow = () => {
  // The sessionId is received via URL parameter (Phase 3)
  return (
    <div className="h-full dark:text-gray-200">
      <h2 className="text-2xl font-semibold mb-6">Chat Session View</h2>
      <p>This is where the conversation history and input will go.</p>
    </div>
  );
};


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><LandingPage /></Layout>} />
        {/* Route for a specific chat session, using the URL parameter :sessionId */}
        <Route path="/chat/:sessionId" element={<Layout><ChatWindow /></Layout>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;