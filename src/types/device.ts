export interface Device {
  id: number;
  user_id: number;
  fingerprint_hash: string;
  device_type: string | null;
  first_seen: string;
  last_seen: string;
  confirmed: boolean;
}