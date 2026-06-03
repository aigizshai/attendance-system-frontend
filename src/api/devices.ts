import client from './client';
import { type Device } from '../types/device';

export const getDevices = () => client.get<Device[]>('/api/devices');
export const confirmDevice = (deviceId: number) =>
  client.post(`/api/devices/confirm/${deviceId}`);

export const getAllDevices = () => client.get<Device[]>('/api/admin/devices');
export const deleteDevice = (deviceId: number) => client.delete(`/api/admin/devices/${deviceId}`);