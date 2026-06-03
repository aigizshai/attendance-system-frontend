import client from './client';
import type { Attendance, MarkAttendanceRequest } from '../types/attendance';

export const markAttendance = (data: MarkAttendanceRequest) =>
  client.post('/api/attendance/mark', data);

export const getAttendanceHistory = (limit?: number) =>
  client.get<Attendance[]>('/api/attendance/history', { params: { limit } });