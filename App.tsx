
import React, { useState } from 'react';
import Header from './components/Header';
import PomodoroTimer from './components/PomodoroTimer';
import Wall from './components/Wall';
import AudioPlayer from './components/AudioPlayer';
import NotificationModal from './components/NotificationModal';
import { SessionType, Task } from './types';

const App: React.FC = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [timerRunning, setTimerRunning] = useState(false);

  const handleSessionComplete = (type: SessionType) => {
    if (type === 'work') {
      setNotificationMsg(`Session Complete! You were focused on "${activeTask?.text || 'your work'}". The site is growing!`);
    } else {
      setNotificationMsg('Break Over! Time to get back to Kirkland. Let\'s go.');
    }
    setShowNotification(true);
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-white pb-10">
      <Header isWiredIn={timerRunning} />
      
      <main className="w-full max-w-[850px] flex flex-col md:flex-row mt-4 px-4 md:space-x-6">
        
        {/* Sidebar Area */}
        <div className="w-full md:w-40 flex-shrink-0 mb-4 md:mb-0">
          <AudioPlayer autoPlayTrigger={timerRunning} />
          
          <div className="mt-4 hidden md:block border border-[#D8DFEA] p-2 bg-yellow-50">
             <div className="text-[9px] font-bold text-yellow-800 uppercase mb-1">Tips</div>
             <p className="text-[9px] text-yellow-700 leading-tight">
               "sorry,my prada's at the cleaners !"
             </p>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 w-full max-w-full overflow-hidden">
          <div className="flex justify-between items-baseline border-b-2 border-[#3B5998] pb-1 mb-4">
             <h2 className="text-[#3B5998] text-sm md:text-md font-bold uppercase tracking-tight">The Social Network</h2>
             <span className="text-[10px] text-gray-400 hidden sm:inline">Kirkland House [H-33]</span>
          </div>

          <PomodoroTimer 
            onSessionComplete={handleSessionComplete} 
            activeTask={activeTask}
            onStatusChange={(running) => setTimerRunning(running)}
          />
          
          <div className="mt-4">
             {/* Stats Box - Now spans full width after profile card removal */}
             <div className="border border-[#D8DFEA] bg-[#F7F7F7] p-2">
                <div className="font-bold text-[#3B5998] text-[10px] mb-2 uppercase border-b border-[#D8DFEA] pb-0.5">Focus Statistics</div>
                <div className="space-y-1 text-[11px]">
                   <div className="flex justify-between max-w-xs"><span className="text-gray-500">Global Rank:</span> <span className="font-bold">#1 [Harvard]</span></div>
                   <div className="flex justify-between max-w-xs"><span className="text-gray-500">Status:</span> <span className="font-bold">{timerRunning ? 'Wired In' : 'At the Desk'}</span></div>
                   <div className="flex justify-between max-w-xs"><span className="text-gray-500">Efficiency:</span> <span className="font-bold">{timerRunning ? 'Maximum' : 'Normal'}</span></div>
                </div>
             </div>
          </div>

          <Wall 
            onSelectTask={(task) => setActiveTask(task)} 
            activeTaskId={activeTask?.id || null} 
          />
        </div>
      </main>

      <footer className="w-full max-w-[850px] mt-10 px-4 text-center border-t border-[#D8DFEA] pt-6 pb-8">
        <p className="text-[11px] text-gray-400 mb-1 italic">
          "The site is live. It's working."
        </p>
        <p className="text-[11px] text-gray-400 mb-3">
          thesocialnetwork &copy; 2004
        </p>
        <div className="flex justify-center space-x-6 text-[11px] text-[#3B5998]">
          <span>about</span>
          <span>terms</span>
          <span>privacy</span>
        </div>
      </footer>

      <NotificationModal 
        show={showNotification} 
        onClose={() => setShowNotification(false)}
        title="Network Alert"
        message={notificationMsg}
      />
    </div>
  );
};

export default App;
