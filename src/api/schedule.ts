import client from './client';
import { type Discipline, type Schedule } from '../types/schedule';

export const getCurrentSchedule = () =>
  client.get<Schedule | null>('/api/schedule/current');

export const getScheduleByDate = (date: string) =>
  client.get<Schedule[]>('/api/schedule/date', { params: { date } });

// Импорт .ics – multipart/form-data
export const importSchedule = (groupId: number, file: File) => {
  const formData = new FormData();
  formData.append('group_id', groupId.toString());
  formData.append('file', file);
  return client.post('/api/schedule/import', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

// Админские CRUD для дисциплин
export const getDisciplines = () => client.get<Discipline[]>('/api/disciplines');
export const createDiscipline = (name: string) => client.post('/api/disciplines', { name });
export const updateDiscipline = (id: number, name: string) => client.put(`/api/disciplines/${id}`, { name });
export const deleteDiscipline = (id: number) => client.delete(`/api/disciplines/${id}`);

// Админские CRUD для расписания
export const getSchedules = (params?: { group_id?: number; from?: string; to?: string }) =>
  client.get<Schedule[]>('/api/admin/schedules', { params });
export const createSchedule = (data: Omit<Schedule, 'id'>) => client.post('/api/admin/schedules', data);
export const updateSchedule = (id: number, data: Partial<Schedule>) => client.put(`/api/admin/schedules/${id}`, data);
export const deleteSchedule = (id: number) => client.delete(`/api/admin/schedules/${id}`);