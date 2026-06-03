import React, { useState } from 'react';
import { getScheduleByDate } from '../../api/schedule';
import { useAsyncData } from '../../hooks/useAsyncData';
import styles from './ScheduleView.module.scss';

const ScheduleView: React.FC = () => {
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const { data: schedule, loading } = useAsyncData(
    () => getScheduleByDate(date).then(res => res.data),
    [date]
  );

  return (
    <div>
      <h1>Schedule</h1>
      <div className={`form-group ${styles.datePicker}`}>
        <label>Date: </label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      {loading ? (
        <div className="loading">Loading...</div>
      ) : (
        <div className="table-responsive">
          <table className="data-table">
            <thead>
              <tr>
                <th>Время</th>
                <th>Предмент</th>
                <th>Преподаватель</th>
                <th>Кабинет</th>
              </tr>
            </thead>
            <tbody>
              {schedule?.map(item => (
                <tr key={item.id}>
                  <td data-label="Время">
                    {new Date(item.start_time).toLocaleTimeString()} - {new Date(item.end_time).toLocaleTimeString()}
                  </td>
                  <td data-label="Предмет">{item.discipline_name || `ID: ${item.discipline_id}`}</td>
                  <td data-label="Преподаватель">{item.teacher_name || '-'}</td>
                  <td data-label="Кабинет">{item.room}</td>
                </tr>
              ))}
              {(!schedule || schedule.length === 0) && (
                <tr>
                  <td colSpan={4}>No classes on this date</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ScheduleView;