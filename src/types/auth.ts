export interface LoginRequest {
  email: string;
  password: string;
  fingerprint: string;
}

export interface LoginResponse {
  token: string;
}

export interface User {
  id: number;
  email: string;
  full_name: string;
  role: 'student' | 'teacher' | 'admin';
  created_at: string;
}

export interface Device {
  id: number;
  user_id: number;
  fingerprint_hash: string;
  device_type: string | null;
  first_seen: string;
  last_seen: string;
  confirmed: boolean;
}