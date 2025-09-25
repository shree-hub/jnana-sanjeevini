import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  // Fix: Add onClick prop to make the Card component clickable.
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-white dark:bg-slate-800 rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
