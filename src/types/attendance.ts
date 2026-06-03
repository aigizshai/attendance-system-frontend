export interface Attendance {
  id: number;
  student_id: number;
  schedule_id: number;
  status: 'present' | 'late' | 'absent';
  marked_at: string;
  ip_address?: string;
  ap_mac?: string;
}

export interface MarkAttendanceRequest {
  schedule_id: number;
}

export interface AttendanceWithStudent extends Attendance {
  student_full_name: string;
  student_card: string;
}