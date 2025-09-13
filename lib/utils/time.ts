import { format, formatDuration, intervalToDuration } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const formatTime = (milliseconds: number): string => {
  const duration = intervalToDuration({ start: 0, end: milliseconds });
  
  const hours = duration.hours || 0;
  const minutes = duration.minutes || 0;
  const seconds = duration.seconds || 0;
  
  if (hours > 0) {
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }
  
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};

export const formatTimeDetailed = (milliseconds: number): string => {
  const duration = intervalToDuration({ start: 0, end: milliseconds });
  
  const parts: string[] = [];
  
  if (duration.hours && duration.hours > 0) {
    parts.push(`${duration.hours}h`);
  }
  
  if (duration.minutes && duration.minutes > 0) {
    parts.push(`${duration.minutes}min`);
  }
  
  if (duration.seconds && duration.seconds > 0 && parts.length === 0) {
    parts.push(`${duration.seconds}s`);
  }
  
  return parts.length > 0 ? parts.join(' ') : '0min';
};

export const formatDate = (dateString: string): string => {
  return format(new Date(dateString), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR });
};

export const formatDateShort = (dateString: string): string => {
  return format(new Date(dateString), 'dd/MM/yyyy', { locale: ptBR });
};

export const getCurrentTimestamp = (): string => {
  return new Date().toISOString();
};

export const generateId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};
