export interface Project {
  id: string;
  name: string;
  client?: string;
  description?: string;
  totalTime: number; // em milissegundos
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TimeSession {
  id: string;
  projectId: string;
  startTime: string;
  endTime?: string;
  duration: number; // em milissegundos
  createdAt: string;
}

export interface TimerState {
  isRunning: boolean;
  startTime?: string;
  elapsedTime: number;
  currentProjectId?: string;
}

export interface AppContextType {
  // Projetos
  projects: Project[];
  addProject: (project: Omit<Project, 'id' | 'totalTime' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  
  // Sessões de tempo
  sessions: TimeSession[];
  addSession: (session: Omit<TimeSession, 'id' | 'createdAt'>) => Promise<void>;
  getSessionsByProject: (projectId: string) => TimeSession[];
  
  // Timer
  timerState: TimerState;
  startTimer: (projectId: string) => void;
  pauseTimer: () => void;
  stopTimer: () => Promise<void>;
  
  // Carregamento
  isLoading: boolean;
}
