import React, { useState } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import { TaskProvider, useTasks } from './context/taskContext';
import Header from './components/Layout/Header';
import MainContent from './components/Layout/MainContent';
import TaskModal from './components/TaskForm/Taskmodal';

// Root component that handles state and layout
const AppContent = () => {
  const { handleDragEnd } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const handleOpenModal = (task = null) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTaskToEdit(null);
  };
  
  // Custom BoardColumn to pass the edit handler
  // const WrappedMainContent = () => (
  //   <MainContent 
  //     // This function needs to be drilled down to TaskCard
  //     onEditTask={handleOpenModal} 
  //   />
  // );


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header onAddTask={() => handleOpenModal(null)} />
      
      <DragDropContext onDragEnd={handleDragEnd}>
        {/* Pass the edit handler down to MainContent and then to TaskCard */}
        <MainContent 
          onEditTask={handleOpenModal}
        />
      </DragDropContext>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={handleCloseModal} 
        taskToEdit={taskToEdit} 
      />
    </div>
  );
};

// Application wrapper with Context Provider
const App = () => (
  <TaskProvider>
    <AppContent />
  </TaskProvider>
);

export default App;