import React from 'react';
import { getDevices, confirmDevice } from '../../api/devices';
import { useAuth } from '../../contexts/AuthContext';
import { useAsyncData } from '../../hooks/useAsyncData';

const Devices: React.FC = () => {
  const { user } = useAuth();
  const { data: devices, refetch, loading } = useAsyncData(
    () => getDevices().then(res => res.data),
    []
  );

  const handleConfirm = async (deviceId: number) => {
    try {
      await confirmDevice(deviceId);
      await refetch();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!devices) return null;

  return (
    <div>
      <h1>My Devices</h1>
      <div className="table-responsive">
        <table className="data-table">
          <thead><tr><th>устройство</th><th>Первый вход</th><th>Последний вход</th><th>Подтвержденное</th><th>Действия</th></tr></thead>
          <tbody>
            {devices.map(dev => (
              <tr key={dev.id}>
                <td data-label="Устройство">{dev.device_type || 'unknown'} (hash: {dev.fingerprint_hash.slice(0, 8)}...)</td>
                <td data-label="Первый вход">{new Date(dev.first_seen).toLocaleString()}</td>
                <td data-label="Последний вход">{new Date(dev.last_seen).toLocaleString()}</td>
                <td data-label="Подтвержденное">{dev.confirmed ? 'Да' : 'Нет'}</td>
                <td data-label="Действие">
                  {!dev.confirmed && user?.role === 'admin' && (
                    <button className="btn btn-secondary" onClick={() => handleConfirm(dev.id)}>Confirm</button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Devices;