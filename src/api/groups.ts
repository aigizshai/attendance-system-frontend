import client from './client';
import type { Group, Student } from '../types/group';
import type { AttendanceWithStudent } from '../types/attendance';
import type { Schedule } from '../types/schedule';

// для преподавателя: список групп, которые он ведёт (пока заглушка, надо реализовать на бэкенде)
export const getTeacherGroups = () => client.get<Group[]>('/api/teacher/groups');

// список студентов группы
export const getGroupStudents = (groupId: number) => client.get<Student[]>(`/api/groups/${groupId}/students`);

// посещаемость группы на конкретном занятии
export const getGroupAttendance = (scheduleId: number) => client.get<AttendanceWithStudent[]>(`/api/attendance/schedule/${scheduleId}`);

// обновить статус посещаемости (для преподавателя)
export const updateAttendanceStatus = (attendanceId: number, status: string) => 
  client.put(`/api/attendance/${attendanceId}/status`, { status });

export const getGroupSchedules = (groupId: number, from?: string, to?: string) =>
  client.get<Schedule[]>(`/api/groups/${groupId}/schedules`, { params: { from, to } });

// для администратора: список всех групп
export const getGroups = () => client.get<Group[]>('/api/groups');

