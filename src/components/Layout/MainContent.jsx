import React from 'react';
import BoardColumn from '../Board/BoardColumn';
import FilterControls from '../Filters/FilterControls';
import { useTasks } from '../../context/taskContext';

const MainContent = () => {
  const { tasks, statusOptions } = useTasks();

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };
  
  return (
    <main className="flex-grow p-4 md:p-8 overflow-auto">
      <FilterControls />

      {/* Responsive Board Layout: Grid for desktop, horizontal scroll for mobile */}
      <div className="
        grid gap-4 
        md:grid-cols-3 
        lg:gap-6
        // Mobile layout overrides
        flex flex-row overflow-x-auto whitespace-nowrap md:whitespace-normal
        min-h-[70vh] // Ensure columns have enough height
      ">
        {statusOptions.map((status) => (
          <BoardColumn 
            key={status} 
            status={status} 
            tasks={getTasksByStatus(status)} 
          />
        ))}
      </div>
    </main>
  );
};

export default MainContent;