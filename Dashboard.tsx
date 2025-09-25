
import React from 'react';
import Card from '../components/Card';
import type { Page } from '../types';

interface DashboardProps {
    setActivePage: (page: Page) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActivePage }) => {
  const features = [
    {
      title: 'Practice Mock Tests',
      description: 'Sharpen your skills with our curated mock tests designed to challenge and prepare you.',
      page: 'tests' as Page,
      icon: '📝',
      color: 'bg-blue-100 dark:bg-blue-900/50',
    },
    {
      title: 'Review Your Notes',
      description: 'Access and organize your notes efficiently. Never lose track of important information.',
      page: 'notes' as Page,
      icon: '📚',
      color: 'bg-green-100 dark:bg-green-900/50',
    },
    {
      title: 'Ask AI Assistant',
      description: 'Get instant help and explanations on complex topics from your personal AI tutor.',
      page: 'ai' as Page,
      icon: '🤖',
      color: 'bg-purple-100 dark:bg-purple-900/50',
    },
  ];

  return (
    <div className="animate-fade-in">
      <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-md mb-8">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-2">Welcome Back!</h1>
        <p className="text-slate-600 dark:text-slate-400">Ready to dive back into your learning journey? Let's get started.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature) => (
          <Card key={feature.title} className="transform hover:-translate-y-2 transition-transform duration-300">
             <div className={`p-6 ${feature.color}`}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2">{feature.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">{feature.description}</p>
                <button
                    onClick={() => setActivePage(feature.page)}
                    className="font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                >
                    Go to {feature.page.charAt(0).toUpperCase() + feature.page.slice(1)} &rarr;
                </button>
             </div>
          </Card>
        ))}
      </div>
      <style>{`
        @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fade-in 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
