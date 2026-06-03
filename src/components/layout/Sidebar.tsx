import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  if (!user) return null;

  const links = [];
  if (user.role === 'student') {
    links.push({ to: '/student', label: 'Дашборд' });
    links.push({ to: '/attendance-history', label: 'Посещаемость' });
    links.push({ to: '/schedule', label: 'Расписание' });
    links.push({ to: '/devices', label: 'Устройства' });
  } else if (user.role === 'teacher') {
    links.push({ to: '/teacher', label: 'Дашборд' });
    links.push({ to: '/groups', label: 'Группы' });
    links.push({ to: '/import-schedule', label: 'Импорт расписания' });
    links.push({ to: '/devices', label: 'Устройства' });
  } else if (user.role === 'admin') {
    links.push({ to: '/admin', label: 'Дашборд' });
    links.push({ to: '/import-schedule', label: 'Импорт расписания' });
    links.push({ to: '/devices', label: 'Устройства' });
    links.push({ to: '/access-points', label: 'Точки доступа' });
    links.push({ to: '/schedule-editor', label: 'Редактировать расписание' });
    links.push({ to: '/import-users', label: 'Импортировать пользователей' });
    links.push({ to: '/admin/devices', label: 'Все устройства' });
  }

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <ul className="sidebar-nav">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} onClick={onClose}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>
      {isOpen && <div className="sidebar-overlay sidebar-overlay--visible" onClick={onClose} />}
    </>
  );
};

export default Sidebar;