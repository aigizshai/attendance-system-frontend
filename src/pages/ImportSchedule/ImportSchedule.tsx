import React, { useState } from 'react';
import { importSchedule } from '../../api/schedule';

const ImportSchedule: React.FC = () => {
  const [groupId, setGroupId] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupId || !file) {
      setMessage('Please fill in group ID and select a file');
      return;
    }
    setLoading(true);
    try {
      const res = await importSchedule(parseInt(groupId), file);
      setMessage(`Success: ${res.data.records_affected} records imported`);
    } catch (err: any) {
      setMessage(err.response?.data?.error || 'Import failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Import Schedule (.ics)</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-group">
          <label>Group ID:</label>
          <input type="number" value={groupId} onChange={(e) => setGroupId(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>ICS File:</label>
          <input type="file" accept=".ics" onChange={(e) => setFile(e.target.files?.[0] || null)} required />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Importing...' : 'Import'}</button>
        </div>
      </form>
      {message && <div className="message">{message}</div>}
    </div>
  );
};

export default ImportSchedule;