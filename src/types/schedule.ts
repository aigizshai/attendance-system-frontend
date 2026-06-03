export interface Discipline {
  id: number;
  name: string;
}

export interface Schedule {
  id: number;
  group_id: number;
  discipline_id: number;
  discipline_name?: string; // для отображения
  teacher_name?: string;
  teacher_full_name?: string;
  room: string;
  date: string;
  start_time: string;
  end_time: string;
}