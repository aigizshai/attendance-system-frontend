import client from './client';

// Импорт пользователей из CSV
export const importUsersCSV = (formData: FormData) =>
  client.post('/api/admin/import-users', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

// (опционально) Получение всех групп (уже может быть в groups.ts)
export const getAllGroups = () => client.get('/api/groups');

// (опционально) Получение всех дисциплин (уже может быть в schedule.ts)
export const getAllDisciplines = () => client.get('/api/disciplines');

// (опционально) CRUD для расписания (если ещё нет)
export const adminGetSchedules = (params?: { group_id?: number; from?: string; to?: string }) =>
  client.get('/api/admin/schedules', { params });
export const adminCreateSchedule = (data: any) => client.post('/api/admin/schedules', data);
export const adminUpdateSchedule = (id: number, data: any) => client.put(`/api/admin/schedules/${id}`, data);
export const adminDeleteSchedule = (id: number) => client.delete(`/api/admin/schedules/${id}`);