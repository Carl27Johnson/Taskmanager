import './App.css';
import TaskInput from './components/TaskInput';  
import TaskOutput from './components/TaskOutput'; 
import { useState } from 'react';

function App() {
  const [tasks, setTasks] = useState([]); // State to hold the list of tasks

  function addTask(text) {
    const newTask = { id: Date.now(), text }; 
    setTasks(prevTasks => [...prevTasks , newTask]); 
  }

  function deleteTask(id) {
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  }

  return (
    <div>
      <h1>Task Manager</h1> 
      <TaskInput onAdd={addTask} /> 
      <TaskOutput tasks={tasks} onDeleteTask={deleteTask} /> 
    </div>
  );
}

export default App;