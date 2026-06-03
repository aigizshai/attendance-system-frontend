import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { logout } from '../../api/auth';
import { useFingerprint } from '../../hooks/useFingerprint';

interface HeaderProps {
  onMenuToggle?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const { user, setUser } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { fingerprint } = useFingerprint();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (fingerprint) {
      await logout(fingerprint);
    }
    localStorage.removeItem('token');
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header__logo">
        <button className="mobile-menu-toggle" onClick={onMenuToggle} aria-label="Menu">
          ☰
        </button>
        <span>Система учета посещаемости</span>
      </div>
      <div className="header__user">
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <div className="user-name">
          <span>{user?.full_name}</span>
          <span> ({user?.role})</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Выход
        </button>
      </div>
    </header>
  );
};

export default Header;