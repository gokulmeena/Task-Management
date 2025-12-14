import React from 'react';
import Button from '../UI/Button';

const Header = ({ onAddTask }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center py-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
          Gokul Task Manager
        </h1>
        <Button onClick={onAddTask} variant="primary">
          + Add New Task
        </Button>
      </div>
    </header>
  );
};

export default Header;