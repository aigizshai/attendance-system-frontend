import React, { useState } from 'react';
import { getGroups } from '../../api/groups';
import { getDisciplines, createSchedule, updateSchedule, deleteSchedule } from '../../api/schedule';
import { useAsyncData } from '../../hooks/useAsyncData';

const ScheduleEditor: React.FC = () => {
  const [form, setForm] = useState({ group_id: '', discipline_id: '', room: '', date: '', start_time: '', end_time: '' });
  const [editingId, setEditingId] = useState<number | null>(null);

  const { data: groups } = useAsyncData(
    () => getGroups().then(res => res.data),
    []
  );
  const { data: disciplines } = useAsyncData(
    () => getDisciplines().then(res => res.data),
    []
  );
  // TODO: замените на реальный API для получения списка расписаний
  const { data: schedules, refetch } = useAsyncData(
    () => Promise.resolve([] as any[]), // заглушка
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = { ...form, group_id: Number(form.group_id), discipline_id: Number(form.discipline_id) };
    if (editingId) {
      await updateSchedule(editingId, data);
    } else {
      await createSchedule(data);
    }
    resetForm();
    await refetch();
  };

  const handleDelete = async (id: number) => {
    if (confirm('Delete schedule?')) {
      await deleteSchedule(id);
      await refetch();
    }
  };

  const resetForm = () => {
    setForm({ group_id: '', discipline_id: '', room: '', date: '', start_time: '', end_time: '' });
    setEditingId(null);
  };

  if (!groups || !disciplines) return <div className="loading">Loading...</div>;

  return (
    <div>
      <h1>Edit Schedule</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Group</label>
          <select name="group_id" value={form.group_id} onChange={e => setForm({...form, group_id: e.target.value})} required>
            <option value="">Select group</option>
            {groups.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Discipline</label>
          <select name="discipline_id" value={form.discipline_id} onChange={e => setForm({...form, discipline_id: e.target.value})} required>
            <option value="">Select discipline</option>
            {disciplines.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Room</label>
          <input type="text" placeholder="Room" value={form.room} onChange={e => setForm({...form, room: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>Start time</label>
          <input type="datetime-local" value={form.start_time} onChange={e => setForm({...form, start_time: e.target.value})} required />
        </div>
        <div className="form-group">
          <label>End time</label>
          <input type="datetime-local" value={form.end_time} onChange={e => setForm({...form, end_time: e.target.value})} required />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">{editingId ? 'Update' : 'Create'}</button>
          {editingId && <button type="button" className="btn btn-secondary" onClick={resetForm}>Cancel</button>}
        </div>
      </form>
      <div className="table-responsive">
        <table className="data-table">
          <thead><tr><th>Group</th><th>Discipline</th><th>Room</th><th>Date</th><th>Start</th><th>End</th><th>Actions</th></tr></thead>
          <tbody>
            {schedules?.map(s => (
              <tr key={s.id}>
                <td data-label="Group">{s.group_id}</td>
                <td data-label="Discipline">{s.discipline_id}</td>
                <td data-label="Room">{s.room}</td>
                <td data-label="Date">{s.date}</td>
                <td data-label="Start">{s.start_time}</td>
                <td data-label="End">{s.end_time}</td>
                <td data-label="Actions">
                  <button className="btn btn-secondary" onClick={() => setEditingId(s.id)}>Edit</button>
                  <button className="btn btn-secondary" onClick={() => handleDelete(s.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ScheduleEditor;