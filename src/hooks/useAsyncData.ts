// src/hooks/useAsyncData.ts
import { useEffect, useRef, useState, useCallback } from 'react';

export function useAsyncData<T>(
  asyncFn: () => Promise<T>,
  dependencies: React.DependencyList = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);
  const isMountedRef = useRef(true);
  const asyncFnRef = useRef(asyncFn);

  // Обновляем ref при изменении asyncFn
  useEffect(() => {
    asyncFnRef.current = asyncFn;
  }, [asyncFn]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await asyncFnRef.current();
      if (isMountedRef.current) {
        setData(result);
      }
    } catch (err) {
      if (isMountedRef.current) {
        setError(err instanceof Error ? err : new Error(String(err)));
      }
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, []); 

  useEffect(() => {
    isMountedRef.current = true;

    const timer = setTimeout(() => {
      fetchData();
    }, 0);
    return () => {
      clearTimeout(timer);
      isMountedRef.current = false;
    };
  }, [fetchData, ...dependencies]);

  const refetch = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch };
}