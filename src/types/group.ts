export interface Group {
  id: number;
  name: string;
  specialization: string;
}

export interface Student {
  id: number;
  student_card: string;
  full_name: string;
  group_id: number;
  enrollment_year: number;
}