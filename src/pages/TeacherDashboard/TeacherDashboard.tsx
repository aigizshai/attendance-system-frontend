import React, { useState } from 'react';
import { getTeacherGroups, getGroupSchedules, getGroupAttendance, updateAttendanceStatus } from '../../api/groups';
import { useAsyncData } from '../../hooks/useAsyncData';

const TeacherDashboard: React.FC = () => {
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);
  const [selectedScheduleId, setSelectedScheduleId] = useState<number | null>(null);

  const { data: groups } = useAsyncData(
    () => getTeacherGroups().then(res => res.data),
    []
  );
  const { data: schedules, loading: schedulesLoading } = useAsyncData(
    () => selectedGroupId ? getGroupSchedules(selectedGroupId).then(res => res.data) : Promise.resolve([]),
    [selectedGroupId]
  );
  const { data: attendance, loading: attendanceLoading, refetch } = useAsyncData(
    () => selectedScheduleId ? getGroupAttendance(selectedScheduleId).then(res => res.data) : Promise.resolve([]),
    [selectedScheduleId]
  );

  const handleStatusChange = async (attendanceId: number, newStatus: string) => {
    try {
      await updateAttendanceStatus(attendanceId, newStatus);
      await refetch();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Teacher Dashboard</h1>
      <div className="form-group">
        <label>Select group: </label>
        <select onChange={(e) => setSelectedGroupId(Number(e.target.value))} value={selectedGroupId || ''}>
          <option value="">-- Choose group --</option>
          {groups?.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select>
      </div>

      {selectedGroupId && schedules && schedules.length > 0 && (
        <div className="form-group">
          <label>Select class: </label>
          <select onChange={(e) => setSelectedScheduleId(Number(e.target.value))} value={selectedScheduleId || ''}>
            <option value="">-- Choose class --</option>
            {schedules.map(s => (
              <option key={s.id} value={s.id}>
                {s.discipline_name || s.discipline_id} - {new Date(s.start_time).toLocaleString()}
              </option>
            ))}
          </select>
        </div>
      )}

      {selectedScheduleId && (
        <div>
          <h3>Attendance</h3>
          {attendanceLoading ? (
            <div className="loading">Loading...</div>
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr><th>Студент</th><th>Карточка студента</th><th>Студент</th><th>Отметка</th><th>Действие</th></tr>
                </thead>
                <tbody>
                  {attendance?.map(a => (
                    <tr key={a.id}>
                      <td data-label="Студент">{a.student_full_name}</td>
                      <td data-label="Карточка студента">{a.student_card}</td>
                      <td data-label="Статус">{a.status}</td>
                      <td data-label="Отметка">{a.marked_at ? new Date(a.marked_at).toLocaleString() : '-'}</td>
                      <td data-label="Действие">
                        <select value={a.status} onChange={(e) => handleStatusChange(a.id, e.target.value)}>
                          <option value="present">Присутсвие</option>
                          <option value="late">Опоздание</option>
                          <option value="absent">Отсутствие</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;