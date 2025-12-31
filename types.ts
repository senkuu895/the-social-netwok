
export type TimerStatus = 'idle' | 'running' | 'paused';
export type SessionType = 'work' | 'shortBreak' | 'longBreak';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export interface PomodoroState {
  timeLeft: number;
  status: TimerStatus;
  sessionType: SessionType;
  sessionsCompleted: number;
}
