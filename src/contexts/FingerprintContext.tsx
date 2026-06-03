import React, { createContext, useEffect, useState, type ReactNode } from 'react';
import FingerprintJS from '@fingerprintjs/fingerprintjs';

interface FingerprintContextType {
  fingerprint: string | null;
  loading: boolean;
}

export const FingerprintContext = createContext<FingerprintContextType | undefined>(undefined);

export const FingerprintProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [fingerprint, setFingerprint] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const load = async () => {
      try {
        const stored = localStorage.getItem('fingerprint');
        if (stored) {
          if (isMounted) {
            setFingerprint(stored);
            setLoading(false);
          }
          return;
        }
        const fp = await FingerprintJS.load();
        const result = await fp.get();
        const visitorId = result.visitorId;
        localStorage.setItem('fingerprint', visitorId);
        if (isMounted) {
          setFingerprint(visitorId);
          setLoading(false);
        }
      } catch (err) {
        console.error('Fingerprint error:', err);
        if (isMounted) setLoading(false);
      }
    };
    load();
    return () => { isMounted = false; };
  }, []);

  return (
    <FingerprintContext.Provider value={{ fingerprint, loading }}>
      {children}
    </FingerprintContext.Provider>
  );
};