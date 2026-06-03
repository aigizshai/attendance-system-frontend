import React, { useState } from 'react';
import { getCurrentSchedule } from '../../api/schedule';
import { markAttendance } from '../../api/attendance';
import { useAsyncData } from '../../hooks/useAsyncData';

const StudentDashboard: React.FC = () => {
  const { data: currentSchedule, refetch, loading } = useAsyncData(
    () => getCurrentSchedule().then(res => res.data),
    []
  );
  const [marking, setMarking] = useState(false);
  const [message, setMessage] = useState('');

  const handleMark = async () => {
    if (!currentSchedule) {
      setMessage('No active class to mark');
      return;
    }
    setMarking(true);
    try {
      await markAttendance({ schedule_id: currentSchedule.id });
      setMessage('Attendance marked successfully!');
      await refetch();
    } catch (err: any) {
      setMessage(err.response?.data?.error || 'Failed to mark attendance');
    } finally {
      setMarking(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div>
      <h1>Student Dashboard</h1>
      <div className="card">
        <h2>Current Class</h2>
        {currentSchedule ? (
          <div>
            <p><strong>Discipline:</strong> {currentSchedule.discipline_name || `ID: ${currentSchedule.discipline_id}`}</p>
            <p><strong>Room:</strong> {currentSchedule.room}</p>
            <p><strong>Time:</strong> {new Date(currentSchedule.start_time).toLocaleTimeString()} - {new Date(currentSchedule.end_time).toLocaleTimeString()}</p>
            <button className="btn btn-primary" onClick={handleMark} disabled={marking}>
              {marking ? 'Marking...' : 'Mark Attendance'}
            </button>
          </div>
        ) : (
          <p>No active class at the moment</p>
        )}
        {message && <div className="message">{message}</div>}
      </div>
    </div>
  );
};

export default StudentDashboard;