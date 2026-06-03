import React, { useState } from 'react';
import { importUsersCSV } from '../../api/admin';

const ImportUsers: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState('');
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    try {
      const res = await importUsersCSV(formData);
      setMessage(`Imported ${res.data.imported} users`);
    } catch (err) {
      setMessage('Error importing');
    }
  };
  return (
    <div>
      <h1>Import Users (CSV)</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>CSV File:</label>
          <input type="file" accept=".csv" onChange={e => setFile(e.target.files?.[0] || null)} required />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">Import</button>
        </div>
      </form>
      {message && <p className="message">{message}</p>}
    </div>
  );
};

export default ImportUsers;