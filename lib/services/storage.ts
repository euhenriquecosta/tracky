import AsyncStorage from '@react-native-async-storage/async-storage';
import { Project, TimeSession, TimerState } from '../types';

const STORAGE_KEYS = {
  PROJECTS: '@tracky_projects',
  SESSIONS: '@tracky_sessions',
  TIMER_STATE: '@tracky_timer_state',
};

export class StorageService {
  // Projetos
  static async getProjects(): Promise<Project[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.PROJECTS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Erro ao buscar projetos:', error);
      return [];
    }
  }

  static async saveProjects(projects: Project[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    } catch (error) {
      console.error('Erro ao salvar projetos:', error);
      throw error;
    }
  }

  // Sessões
  static async getSessions(): Promise<TimeSession[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SESSIONS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Erro ao buscar sessões:', error);
      return [];
    }
  }

  static async saveSessions(sessions: TimeSession[]): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
    } catch (error) {
      console.error('Erro ao salvar sessões:', error);
      throw error;
    }
  }

  // Timer State
  static async getTimerState(): Promise<TimerState | null> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.TIMER_STATE);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Erro ao buscar estado do timer:', error);
      return null;
    }
  }

  static async saveTimerState(timerState: TimerState): Promise<void> {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.TIMER_STATE, JSON.stringify(timerState));
    } catch (error) {
      console.error('Erro ao salvar estado do timer:', error);
      throw error;
    }
  }

  static async clearTimerState(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEYS.TIMER_STATE);
    } catch (error) {
      console.error('Erro ao limpar estado do timer:', error);
      throw error;
    }
  }

  // Limpeza completa (para desenvolvimento/debug)
  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([
        STORAGE_KEYS.PROJECTS,
        STORAGE_KEYS.SESSIONS,
        STORAGE_KEYS.TIMER_STATE,
      ]);
    } catch (error) {
      console.error('Erro ao limpar dados:', error);
      throw error;
    }
  }
}
