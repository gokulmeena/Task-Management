import React, { createContext, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { v4 as uuidv4 } from 'uuid'; 

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useLocalStorage('tasks');
  const [filters, setFilters] = React.useState({ priority: 'All', sort: 'newest' });

  // --- Task ID Utility ---
  const generateUniqueId = () => uuidv4();

  // --- CRUD Operations ---
  const addTask = (newTaskData) => {
    // Conflict Handling: Append numbering if title exists in the board
    const duplicates = tasks.filter(t => t.title === newTaskData.title && t.status === newTaskData.status);
    let finalTitle = newTaskData.title;
    if (duplicates.length > 0) {
        finalTitle = `${newTaskData.title} (${duplicates.length + 1})`;
    }

    const newTask = {
      ...newTaskData,
      id: generateUniqueId(),
      createdAt: new Date().toISOString(),
      title: finalTitle,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const updateTask = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
  };

  const deleteTask = (taskId) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };

  // --- Drag & Drop Handler ---
  const handleDragEnd = (result) => {
    const { destination, draggableId } = result;

    if (!destination) return;
    
    // Update status based on the destination column ID
    const taskToMove = tasks.find(t => t.id === draggableId);
    if (taskToMove && taskToMove.status !== destination.droppableId) {
      updateTask({ ...taskToMove, status: destination.droppableId });
    }
    // Note: Reordering within the same list is not strictly required by the MVP
  };

  // --- Filtering and Sorting Logic ---
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // 1. Filtering by Priority
    if (filters.priority !== 'All') {
      result = result.filter(task => task.priority === filters.priority);
    }

    // 2. Sorting
    result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();
      const dueA = new Date(a.dueDate).getTime();
      const dueB = new Date(b.dueDate).getTime();

      if (filters.sort === 'newest') return dateB - dateA;
      if (filters.sort === 'oldest') return dateA - dateB;
      // Closest due date first
      if (filters.sort === 'closestDue') return dueA - dueB; 
      return 0;
    });

    return result;
  }, [tasks, filters]);

  const contextValue = {
    tasks: filteredAndSortedTasks,
    addTask,
    updateTask,
    deleteTask,
    handleDragEnd,
    filters,
    setFilters,
    statusOptions: ["To-Do", "In-Progress", "Completed"],
    priorityOptions: ["Low", "Medium", "High"],
  };

  return (
    <TaskContext.Provider value={contextValue}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);