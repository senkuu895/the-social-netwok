
import React, { useState } from 'react';
import { Task } from '../types';

interface WallProps {
  onSelectTask: (task: Task) => void;
  activeTaskId: string | null;
}

const Wall: React.FC<WallProps> = ({ onSelectTask, activeTaskId }) => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Define the Facemash ranking algorithm', completed: false, createdAt: Date.now() },
    { id: '2', text: 'Hack Kirkland House servers', completed: true, createdAt: Date.now() - 3600000 },
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const task: Task = {
      id: Math.random().toString(36).substr(2, 9),
      text: newTask,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks([task, ...tasks]);
    setNewTask('');
  };

  const toggleComplete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="mt-4">
      <div className="bg-[#D8DFEA] px-2 py-1 font-bold text-[#3B5998] text-xs flex justify-between">
        <span>The Product Roadmap</span>
        <span className="text-[9px] uppercase">Select to Focus</span>
      </div>
      
      <div className="border border-[#D8DFEA] border-t-0 p-3 bg-white">
        <form onSubmit={addTask} className="mb-3 flex space-x-2">
          <input 
            type="text" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add new task..."
            className="flex-1 border border-gray-300 p-1 text-[11px] focus:outline-none focus:border-[#3B5998]"
          />
          <button type="submit" className="bg-[#3B5998] text-white text-[10px] font-bold px-2 py-1 border border-black uppercase">
            Post
          </button>
        </form>

        <div className="space-y-1">
          {tasks.map((task) => (
            <div 
              key={task.id} 
              onClick={() => onSelectTask(task)}
              className={`group flex items-center justify-between p-1 cursor-pointer border ${activeTaskId === task.id ? 'bg-[#F7F7F7] border-[#3B5998]' : 'border-transparent hover:bg-gray-50'}`}
            >
              <div className="flex items-center overflow-hidden">
                <input 
                  type="checkbox" 
                  checked={task.completed}
                  onChange={() => {}} 
                  onClick={(e) => toggleComplete(task.id, e)}
                  className="mr-2 flex-shrink-0"
                />
                <span className={`text-[11px] truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-800'} ${activeTaskId === task.id ? 'font-bold' : ''}`}>
                  {task.text}
                </span>
              </div>
              {activeTaskId === task.id && (
                <span className="text-[9px] text-[#3B5998] font-bold ml-2 flex-shrink-0">[ACTIVE]</span>
              )}
            </div>
          ))}
          {tasks.length === 0 && <p className="text-[10px] text-gray-400 text-center py-2">No tasks yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default Wall;
