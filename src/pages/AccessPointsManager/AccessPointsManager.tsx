import React, { useState } from 'react';
import { getAccessPoints, createAccessPoint, updateAccessPoint, deleteAccessPoint, type AccessPoint } from '../../api/access_points';
import { useAsyncData } from '../../hooks/useAsyncData';

const AccessPointsManager: React.FC = () => {
  const [editing, setEditing] = useState<AccessPoint | null>(null);
  const [form, setForm] = useState({ mac_address: '', room: '', building: '', description: '' });

  const { data: points, refetch } = useAsyncData(
    () => getAccessPoints().then(res => res.data),
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editing) {
        await updateAccessPoint(editing.id, form);
      } else {
        await createAccessPoint(form);
      }
      setForm({ mac_address: '', room: '', building: '', description: '' });
      setEditing(null);
      await refetch();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (ap: AccessPoint) => {
    setEditing(ap);
    setForm({
      mac_address: ap.mac_address,
      room: ap.room,
      building: ap.building || '',
      description: ap.description || ''
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Удалить точку доступа?')) return;
    try {
      await deleteAccessPoint(id);
      await refetch();
    } catch (err) {
      console.error(err);
    }
  };

  if (!points) return <div className="загрузка">Loading...</div>;

  return (
    <div>
      <h1>Access Points Management</h1>
      <form onSubmit={handleSubmit} className="form">
        {/* поля формы */}
        <div className="form-group">
          <label>MAC (XX:XX:XX:XX:XX:XX)</label>
          <input placeholder="XX:XX:XX:XX:XX:XX" value={form.mac_address} onChange={e => setForm({...form, mac_address: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>Кабинет</label>
          <input placeholder="Кабинет" value={form.room} onChange={e => setForm({...form, room: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>Корпус</label>
          <input placeholder="Корпус" value={form.building} onChange={e => setForm({...form, building: e.target.value})} />
        </div>
        <div className="form-group">
          <label>Описание</label>
          <input placeholder="Описание" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{editing ? 'Обновить' : 'Создать'}</button>
          {editing && <button type="button" className="btn btn-secondary" onClick={() => { setEditing(null); setForm({ mac_address: '', room: '', building: '', description: '' }); }}>Cancel</button>}
        </div>
      </form>
      <div className="table-responsive">
        <table className="data-table">
          <thead><tr><th>MAC</th><th>Кабинет</th><th>Корпус</th><th>Описание</th><th>Действия</th></tr></thead>
          <tbody>
            {points.map(ap => (
              <tr key={ap.id}>
                <td data-label="MAC">{ap.mac_address}</td>
                <td data-label="Кабинет">{ap.room}</td>
                <td data-label="Корпус">{ap.building}</td>
                <td data-label="Описание">{ap.description}</td>
                <td data-label="Действия">
                  <button className="btn btn-secondary" onClick={() => handleEdit(ap)}>Edit</button>
                  <button className="btn btn-secondary" onClick={() => handleDelete(ap.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AccessPointsManager;