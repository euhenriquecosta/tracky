import { useState, useRef, useCallback } from 'react';
import { TimerState } from '../types';

interface UseTimerReturn {
  timerState: TimerState;
  startTimer: (projectId: string) => void;
  pauseTimer: () => void;
  stopTimer: () => void;
  updateElapsedTime: () => void;
  setTimerState: React.Dispatch<React.SetStateAction<TimerState>>;
}

export const useTimer = (
  initialState: TimerState = {
    isRunning: false,
    elapsedTime: 0,
  }
): UseTimerReturn => {
  const [timerState, setTimerState] = useState<TimerState>(initialState);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startTimer = useCallback((projectId: string) => {
    const startTime = new Date().toISOString();
    
    setTimerState(prev => ({
      ...prev,
      isRunning: true,
      startTime,
      currentProjectId: projectId,
    }));

    // Limpar intervalo anterior se existir
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    // Iniciar novo intervalo para atualizar o tempo
    intervalRef.current = setInterval(() => {
      setTimerState(prev => {
        if (!prev.isRunning || !prev.startTime) return prev;
        
        const now = new Date().getTime();
        const start = new Date(prev.startTime).getTime();
        const elapsed = now - start;
        
        return {
          ...prev,
          elapsedTime: elapsed,
        };
      });
    }, 1000);
  }, []);

  const pauseTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setTimerState(prev => {
      // Calcular o tempo final antes de pausar
      if (prev.isRunning && prev.startTime) {
        const now = new Date().getTime();
        const start = new Date(prev.startTime).getTime();
        const elapsed = now - start;
        
        return {
          ...prev,
          isRunning: false,
          elapsedTime: elapsed, // Manter o tempo acumulado
        };
      }
      
      return {
        ...prev,
        isRunning: false,
      };
    });
  }, []);

  const stopTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    setTimerState({
      isRunning: false,
      elapsedTime: 0,
    });
  }, []);

  const updateElapsedTime = useCallback(() => {
    setTimerState(prev => {
      if (!prev.isRunning || !prev.startTime) return prev;
      
      const now = new Date().getTime();
      const start = new Date(prev.startTime).getTime();
      const elapsed = now - start;
      
      return {
        ...prev,
        elapsedTime: elapsed,
      };
    });
  }, []);

  return {
    timerState,
    startTimer,
    pauseTimer,
    stopTimer,
    updateElapsedTime,
    setTimerState,
  };
};
