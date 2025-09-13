import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AppContextType, Project, TimeSession, TimerState } from '../types';
import { StorageService } from '../services/storage';
import { useTimer } from '../hooks/use-timer';
import { generateId, getCurrentTimestamp } from '../utils/time';

const AppContext = createContext<AppContextType | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [sessions, setSessions] = useState<TimeSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { timerState, startTimer: startTimerHook, pauseTimer: pauseTimerHook, stopTimer: stopTimerHook, setTimerState } = useTimer();

  // Inicializar dados do storage
  const initializeData = React.useCallback(async () => {
    try {
      setIsLoading(true);

      const [storedProjects, storedSessions, storedTimerState] = await Promise.all([
        StorageService.getProjects(),
        StorageService.getSessions(),
        StorageService.getTimerState(),
      ]);

      setProjects(storedProjects);
      setSessions(storedSessions);

      // Se havia um timer rodando, restaurar o estado
      if (storedTimerState && storedTimerState.isRunning && storedTimerState.currentProjectId) {
        startTimerHook(storedTimerState.currentProjectId);
      }
    } catch (error) {
      console.error('Erro ao inicializar dados:', error);
    } finally {
      setIsLoading(false);
    }
  }, [startTimerHook]);

  // Inicializar dados ao montar o componente
  React.useLayoutEffect(() => {
    initializeData();
  }, [initializeData]);

  // Salvar estado do timer sempre que mudar
  React.useLayoutEffect(() => {
    if (!isLoading) {
      StorageService.saveTimerState(timerState).catch(console.error);
    }
  }, [timerState, isLoading]);

  // Funções de projetos
  const addProject = async (projectData: Omit<Project, 'id' | 'totalTime' | 'createdAt' | 'updatedAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: generateId(),
      totalTime: 0,
      isActive: false,
      createdAt: getCurrentTimestamp(),
      updatedAt: getCurrentTimestamp(),
    };

    const updatedProjects = [...projects, newProject];
    setProjects(updatedProjects);
    await StorageService.saveProjects(updatedProjects);
  };

  const updateProject = async (id: string, updates: Partial<Project>) => {
    const updatedProjects = projects.map(project =>
      project.id === id
        ? { ...project, ...updates, updatedAt: getCurrentTimestamp() }
        : project
    );

    setProjects(updatedProjects);
    await StorageService.saveProjects(updatedProjects);
  };

  const deleteProject = async (id: string) => {
    const updatedProjects = projects.filter(project => project.id !== id);
    const updatedSessions = sessions.filter(session => session.projectId !== id);

    setProjects(updatedProjects);
    setSessions(updatedSessions);

    await Promise.all([
      StorageService.saveProjects(updatedProjects),
      StorageService.saveSessions(updatedSessions),
    ]);
  };

  // Funções de sessões
  const addSession = async (sessionData: Omit<TimeSession, 'id' | 'createdAt'>) => {
    const newSession: TimeSession = {
      ...sessionData,
      id: generateId(),
      createdAt: getCurrentTimestamp(),
    };

    const updatedSessions = [...sessions, newSession];
    setSessions(updatedSessions);
    await StorageService.saveSessions(updatedSessions);

    // Atualizar tempo total do projeto
    const project = projects.find(p => p.id === sessionData.projectId);
    if (project) {
      await updateProject(project.id, {
        totalTime: project.totalTime + sessionData.duration,
      });
    }
  };

  const getSessionsByProject = (projectId: string): TimeSession[] => {
    return sessions.filter(session => session.projectId === projectId);
  };

  // Funções do timer
  const startTimer = (projectId: string) => {
    // Se o timer está pausado no mesmo projeto, retomar
    if (timerState.currentProjectId === projectId && !timerState.isRunning && timerState.elapsedTime > 0) {
      // Retomar timer pausado - ajustar startTime para manter elapsedTime correto
      const now = new Date().getTime();
      const adjustedStartTime = new Date(now - timerState.elapsedTime).toISOString();

      startTimerHook(projectId);

      // Atualizar o startTime no estado para manter a continuidade
      setTimerState(prev => ({
        ...prev,
        startTime: adjustedStartTime,
      }));
    } else {
      // Iniciar novo timer
      startTimerHook(projectId);
    }

    // Marcar projeto como ativo
    updateProject(projectId, { isActive: true }).catch(console.error);
  };

  const pauseTimer = () => {
    pauseTimerHook();

    // Desmarcar todos os projetos como ativos
    projects.forEach(project => {
      if (project.isActive) {
        updateProject(project.id, { isActive: false }).catch(console.error);
      }
    });
  };

  const stopTimer = async () => {
    if (timerState.isRunning && timerState.currentProjectId && timerState.startTime) {
      const endTime = getCurrentTimestamp();
      const duration = timerState.elapsedTime;

      // Adicionar sessão
      await addSession({
        projectId: timerState.currentProjectId,
        startTime: timerState.startTime,
        endTime,
        duration,
      });

      // Desmarcar projeto como ativo
      await updateProject(timerState.currentProjectId, { isActive: false });
    }

    stopTimerHook();
    await StorageService.clearTimerState();
  };

  const contextValue: AppContextType = {
    projects,
    addProject,
    updateProject,
    deleteProject,
    sessions,
    addSession,
    getSessionsByProject,
    timerState,
    startTimer,
    pauseTimer,
    stopTimer,
    isLoading,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext deve ser usado dentro de um AppProvider');
  }
  return context;
};
