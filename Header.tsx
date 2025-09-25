
import React from 'react';
import type { Page } from '../types';

interface HeaderProps {
  currentPage: Page;
}

const pageTitles: Record<Page, string> = {
  dashboard: 'Dashboard',
  tests: 'Mock Tests',
  notes: 'My Notes',
  ai: 'AI Assistant',
};

const Header: React.FC<HeaderProps> = ({ currentPage }) => {
  return (
    <header className="h-20 flex items-center justify-between px-6 lg:px-8 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
      <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">{pageTitles[currentPage]}</h2>
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-slate-200 rounded-full">
            <img src="https://picsum.photos/100" alt="User Avatar" className="w-10 h-10 rounded-full"/>
        </div>
      </div>
    </header>
  );
};

export default Header;
