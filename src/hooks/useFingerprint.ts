import { useContext } from 'react';
import { FingerprintContext } from '../contexts/FingerprintContext';

export const useFingerprint = () => {
  const ctx = useContext(FingerprintContext);
  if (!ctx) throw new Error('useFingerprint must be used within FingerprintProvider');
  return ctx;
};