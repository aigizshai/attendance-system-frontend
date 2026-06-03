import client from './client';

export interface AccessPoint {
  id: number;
  mac_address: string;
  room: string;
  building?: string;
  description?: string;
}

export const getAccessPoints = () => client.get<AccessPoint[]>('/api/access-points');
export const createAccessPoint = (data: Omit<AccessPoint, 'id'>) => client.post('/api/access-points', data);
export const updateAccessPoint = (id: number, data: Partial<AccessPoint>) => client.put(`/api/access-points/${id}`, data);
export const deleteAccessPoint = (id: number) => client.delete(`/api/access-points/${id}`);