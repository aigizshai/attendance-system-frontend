import React from 'react';
import { getAllDevices, deleteDevice, confirmDevice } from '../../api/devices';
import { useAsyncData } from '../../hooks/useAsyncData';

const AllDevices: React.FC = () => {
  const { data: devices, refetch, loading } = useAsyncData(
    () => getAllDevices().then(res => res.data),
    []
  );

  const handleConfirm = async (id: number) => {
    try {
      await confirmDevice(id);
      await refetch();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить устройство?')) return;
    try {
      await deleteDevice(id);
      await refetch();
    } catch (err) { console.error(err); }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!devices) return null;

  return (
    <div>
      <h1>Все устройства</h1>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr><th>ID</th><th>User ID</th><th>Fingerprint</th><th>Тип</th><th>Первый вход</th><th>Последний вход</th><th>Подтвержденное</th><th>Действие</th></tr>
          </thead>
          <tbody>
            {devices.map(d => (
              <tr key={d.id}>
                <td data-label="ID">{d.id}</td>
                <td data-label="User ID">{d.user_id}</td>
                <td data-label="Fingerprint">{d.fingerprint_hash.slice(0, 16)}...</td>
                <td data-label="Type">{d.device_type || '-'}</td>
                <td data-label="Первый вход">{new Date(d.first_seen).toLocaleString()}</td>
                <td data-label="Последний вход">{new Date(d.last_seen).toLocaleString()}</td>
                <td data-label="Подтвержденное">{d.confirmed ? 'Да' : 'Нет'}</td>
                <td data-label="Actions">
                  {!d.confirmed && <button className="btn btn-secondary" onClick={() => handleConfirm(d.id)}>Confirm</button>}
                  <button className="btn btn-secondary" onClick={() => handleDelete(d.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllDevices;