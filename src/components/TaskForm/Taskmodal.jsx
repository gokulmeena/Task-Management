import React, { useState, useEffect } from 'react';
import TaskFormFields from './TaskFormFields';
import Button from '../UI/Button';
import { useTasks } from '../../context/taskContext';

const initialTaskState = {
  title: '',
  description: '',
  priority: 'Medium',
  status: 'To-Do', // Default to To-Do for new tasks
  dueDate: new Date().toISOString(),
};

const TaskModal = ({ isOpen, onClose, taskToEdit }) => {
  const { addTask, updateTask, deleteTask } = useTasks();
  
  const [task, setTask] = useState(initialTaskState);

  useEffect(() => {
    // Populate state if editing an existing task
    if (taskToEdit) {
      setTask(taskToEdit);
    } else {
      setTask(initialTaskState);
    }
  }, [taskToEdit, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task.id) {
      updateTask(task);
    } else {
      addTask(task);
    }
    onClose();
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask(task.id);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50 flex justify-center items-center">
      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md mx-4">
        <h2 className="text-2xl font-bold mb-4 border-b pb-2">
          {task.id ? 'Edit Task' : 'Add New Task'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <TaskFormFields task={task} handleChange={handleChange} />
          
          <div className="mt-6 flex justify-between items-center">
            <div className="space-x-3">
              <Button type="submit" variant="primary">
                {task.id ? 'Save Changes' : 'Create Task'}
              </Button>
              <Button type="button" variant="secondary" onClick={onClose}>
                Cancel
              </Button>
            </div>
            {task.id && (
              <Button type="button" variant="danger" onClick={handleDelete}>
                Delete
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;