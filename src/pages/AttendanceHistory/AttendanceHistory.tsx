import React from 'react';
import { getAttendanceHistory } from '../../api/attendance';
import { useAsyncData } from '../../hooks/useAsyncData';

const AttendanceHistory: React.FC = () => {
  const { data: history, loading } = useAsyncData(
    () => getAttendanceHistory(100).then(res => res.data),
    []
  );

  if (loading) return <div className="loading">Loading...</div>;
  if (!history) return null;

  return (
    <div>
      <h1>Attendance History</h1>
      <div className="table-responsive">
        <table className="data-table">
          <thead><tr><th>Date</th><th>Start Time</th><th>Discipline</th><th>Room</th><th>Status</th><th>Marked At</th></tr></thead>
          <tbody>
            {history.map(att => (
              <tr key={att.id}>
                <td data-label="Date">{new Date(att.marked_at).toLocaleDateString()}</td>
                <td data-label="Start Time">-</td>
                <td data-label="Discipline">{att.schedule_id}</td>
                <td data-label="Room">-</td>
                <td data-label="Status">{att.status}</td>
                <td data-label="Marked At">{new Date(att.marked_at).toLocaleString()}</td>
              </tr>
            ))}
            {history.length === 0 && <tr><td colSpan={6}>No records</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceHistory;