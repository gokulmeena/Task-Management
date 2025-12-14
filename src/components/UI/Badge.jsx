import React from 'react';

const priorityColors = {
  High: 'bg-red-100 text-red-800 border-red-300',
  Medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
  Low: 'bg-blue-100 text-blue-800 border-blue-300',
  'Duplicate Task': 'bg-purple-100 text-purple-800 border-purple-300',
};

const Badge = ({ text, type = 'priority' }) => {
  const style = priorityColors[text] || 'bg-gray-100 text-gray-800 border-gray-300';
  
  return (
    <span 
      className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium border ${style}`}
    >
      {text}
    </span>
  );
};

export default Badge;