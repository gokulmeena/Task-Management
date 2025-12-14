import React from 'react';
import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

const statusColors = {
  "To-Do": "bg-red-500",
  "In-Progress": "bg-blue-500",
  "Completed": "bg-green-500",
};

const BoardColumn = ({ status, tasks, onEditTask }) => {
  return (
    <div className="bg-gray-100 rounded-lg shadow-inner flex-shrink-0 w-80 md:w-auto h-full flex flex-col">
      <div className={`p-4 rounded-t-lg text-white font-bold text-lg sticky top-0 z-[5] ${statusColors[status]}`}>
        {status} ({tasks.length})
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            // Tailwind classes to handle drag-over visual feedback
            className={`p-4 space-y-3 flex-grow overflow-y-auto ${
              snapshot.isDraggingOver ? 'bg-gray-200' : ''
            }`}
          >
            {tasks.map((task, index) => (
              <TaskCard 
                key={task.id} 
                task={task} 
                index={index} 
                onEdit={onEditTask} // Prop drilling to open edit modal
              />
            ))}
            {provided.placeholder}
            {!tasks.length && (
                <p className="text-gray-500 italic text-center pt-10">No tasks in this board.</p>
            )}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default BoardColumn;