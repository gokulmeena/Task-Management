import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { format, isPast } from 'date-fns';
import Badge from '../UI/Badge';

const TaskCard = ({ task, index, onEdit }) => {
  const dueDate = new Date(task.dueDate);
  const isOverdue = isPast(dueDate) && task.status !== 'Completed';

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onEdit(task)}
          className={`
            p-4 bg-white rounded-lg shadow-md cursor-pointer 
            border-l-4 transition-all duration-150 ease-in-out
            ${task.priority === 'High' ? 'border-red-500' : task.priority === 'Medium' ? 'border-yellow-500' : 'border-blue-500'}
            ${snapshot.isDragging ? 'rotate-1 scale-[1.02] shadow-xl' : 'hover:shadow-lg'}
            flex flex-col space-y-2
          `}
        >
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-800 truncate">{task.title}</h4>
            <Badge text={task.priority} />
          </div>
          <p className="text-sm text-gray-600 line-clamp-2">{task.description}</p>
          <div className="flex justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
            <span className={`font-medium ${isOverdue ? 'text-red-600' : 'text-gray-500'}`}>
              Due: {format(dueDate, 'MMM dd')}
              {isOverdue && ' (OVERDUE)'}
            </span>
          </div>
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;