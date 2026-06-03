import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../../api/auth';
import { useFingerprint } from '../../hooks/useFingerprint';
import { useAuth } from '../../contexts/AuthContext';
import styles from './Login.module.scss';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { fingerprint, loading: fpLoading } = useFingerprint();
  const { setUser } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fingerprint) {
      setError('Fingerprint not ready');
      return;
    }
    try {
      const res = await login({ email, password, fingerprint });
      localStorage.setItem('token', res.data.token);
      const meRes = await import('../../api/auth').then(m => m.getMe());
      setUser(meRes.data);
      if (meRes.data.role === 'student') navigate('/student');
      else if (meRes.data.role === 'teacher') navigate('/teacher');
      else navigate('/admin');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    }
  };

  if (fpLoading) return <div className="loading">Loading fingerprint...</div>;

  return (
    <div className={styles.loginContainer}>
      <form onSubmit={handleSubmit} className={`form ${styles.form}`}>
        <h2 className={styles.title}>Login</h2>
        {error && <div className="message error">{error}</div>}
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Login</button>
        </div>
      </form>
    </div>
  );
};

export default Login;