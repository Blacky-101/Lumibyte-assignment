import React from 'react';
import Sidebar from '../Sidebar'; // Will be created in Phase 3
import ThemeToggle from '../ThemeToggle'; // Will be created in Phase 2.5

const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Sidebar Component (placeholder for now) */}
      <Sidebar /> 
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex justify-end items-center p-4 shadow-md dark:shadow-gray-800 bg-white dark:bg-gray-800">
          {/* Theme Toggle Button */}
          <ThemeToggle />
        </header>
        
        {/* The children prop holds the ChatWindow or Landing Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;