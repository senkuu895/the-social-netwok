
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TIMER_CONFIG, QUOTES } from '../constants';
import { SessionType, TimerStatus, Task } from '../types';

interface PomodoroTimerProps {
  onSessionComplete: (type: SessionType) => void;
  activeTask: Task | null;
  onStatusChange?: (isRunning: boolean) => void;
}

const PomodoroTimer: React.FC<PomodoroTimerProps> = ({ onSessionComplete, activeTask, onStatusChange }) => {
  const [timerMode, setTimerMode] = useState<'pomodoro' | 'stopwatch'>('pomodoro');
  const [timeLeft, setTimeLeft] = useState(TIMER_CONFIG.work);
  const [elapsed, setElapsed] = useState(0);
  const [status, setStatus] = useState<TimerStatus>('idle');
  const [sessionType, setSessionType] = useState<SessionType>('work');
  const [quote, setQuote] = useState(QUOTES[1]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => {
    setStatus('running');
    onStatusChange?.(true);
  };

  const pauseTimer = () => {
    setStatus('paused');
    onStatusChange?.(false);
  };

  const resetTimer = useCallback(() => {
    setStatus('idle');
    onStatusChange?.(false);
    if (timerMode === 'pomodoro') {
      setTimeLeft(TIMER_CONFIG[sessionType]);
    } else {
      setElapsed(0);
    }
  }, [sessionType, timerMode, onStatusChange]);

  const switchMode = (mode: 'pomodoro' | 'stopwatch') => {
    if (mode === timerMode || status === 'running') return;
    setTimerMode(mode);
    setStatus('paused');
    onStatusChange?.(false);
  };

  useEffect(() => {
    if (status === 'running') {
      timerRef.current = setInterval(() => {
        if (timerMode === 'pomodoro') {
          setTimeLeft((prev) => {
            if (prev <= 1) {
              if (timerRef.current) clearInterval(timerRef.current);
              onSessionComplete(sessionType);
              setStatus('idle');
              onStatusChange?.(false);
              return 0;
            }
            return prev - 1;
          });
        } else {
          setElapsed((prev) => prev + 1);
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status, timerMode, sessionType, onSessionComplete, onStatusChange]);

  const isRunning = status === 'running';

  return (
    <div className="border border-[#D8DFEA] bg-white">
      <div className="bg-[#D8DFEA] px-3 py-1.5 flex items-center justify-between">
        <div className="flex space-x-3">
          <button 
            disabled={isRunning}
            onClick={() => switchMode('pomodoro')}
            className={`text-[10px] px-3 py-1 border border-gray-400 font-bold transition-opacity ${
              timerMode === 'pomodoro' ? 'bg-[#3B5998] text-white' : 'bg-white text-gray-600'
            } ${isRunning ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
          >
            Pomodoro
          </button>
          <button 
            disabled={isRunning}
            onClick={() => switchMode('stopwatch')}
            className={`text-[10px] px-3 py-1 border border-gray-400 font-bold transition-opacity ${
              timerMode === 'stopwatch' ? 'bg-[#3B5998] text-white' : 'bg-white text-gray-600'
            } ${isRunning ? 'opacity-50 cursor-not-allowed' : 'hover:bg-gray-50'}`}
          >
            Stopwatch
          </button>
        </div>
        <span className="font-bold text-[#3B5998] text-[9px] uppercase hidden sm:inline tracking-widest">Wired In v1.2</span>
      </div>

      <div className="p-8 md:p-12 flex flex-col items-center justify-center">
        <div className="text-[11px] text-[#3B5998] mb-4 font-bold tracking-normal text-center">
          {activeTask ? `[ CODING: ${activeTask.text.toUpperCase()} ]` : '[ NO ACTIVE TASK SELECTED ]'}
        </div>
        
        <div className="text-6xl md:text-8xl font-mono tracking-normal text-[#3B5998] border-[3px] border-[#3B5998] px-8 py-6 bg-[#F7F7F7] shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)] mb-10 transition-all">
          {timerMode === 'pomodoro' ? formatTime(timeLeft) : formatTime(elapsed)}
        </div>

        <div className="flex items-center space-x-4">
          {status !== 'running' ? (
            <button 
              onClick={startTimer}
              className="bg-[#3B5998] text-white font-bold px-10 py-3 border border-black hover:bg-blue-800 text-xs shadow-[1px_1px_0px_black] tracking-wide"
            >
              [ {timerMode === 'pomodoro' ? 'Start Timer' : 'Go Wired In'} ]
            </button>
          ) : (
            <button 
              onClick={pauseTimer}
              className="bg-[#F7F7F7] text-[#3B5998] font-bold px-10 py-3 border border-[#3B5998] text-xs hover:bg-white tracking-wide"
            >
              [ Pause ]
            </button>
          )}
          <button 
            onClick={resetTimer}
            className="bg-white text-gray-400 px-6 py-3 border border-gray-300 text-[11px] hover:text-gray-600 hover:border-gray-400 transition-colors"
          >
            Reset
          </button>
        </div>

        <div className="mt-12 border-t border-dotted border-[#D8DFEA] w-full pt-6 text-center">
          <p className="text-[10px] text-gray-400 italic max-w-sm mx-auto leading-relaxed">
            "{quote}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default PomodoroTimer;
