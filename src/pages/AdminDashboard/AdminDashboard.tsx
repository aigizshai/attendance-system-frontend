import React from 'react';
import { Link } from 'react-router-dom';
import Devices from '../Devices/Devices';
import styles from './AdminDashboard.module.scss';

const AdminDashboard: React.FC = () => {
  return (
    <div>
      <h1>Панель администратора</h1>
      <div className={styles.flexRow}>
        <div className={styles.dashboard__quickLinks}>
          <h2>Quick links</h2>
          <ul>
            <li><Link to="/access-points">Управление точками доступа</Link></li>
            <li><Link to="/devices">Управление устройствами</Link></li>
            <li><Link to="/import-schedule">Импорт расписания</Link></li>
          </ul>
        </div>
        <div className={styles.dashboard__devices}>
          <h2>Устройства (все пользователи)</h2>
          <Devices />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;