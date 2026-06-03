import client from './client';
import { type LoginRequest, type LoginResponse, type User } from '../types/auth';

export const login = (data: LoginRequest) =>
  client.post<LoginResponse>('/api/auth/login', data);

export const logout = (fingerprint: string) =>
  client.post('/api/auth/logout', { fingerprint });

export const getMe = () =>
  client.get<User>('/api/auth/me');