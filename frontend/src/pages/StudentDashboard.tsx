import React, { useEffect, useState } from 'react';
import { useAuth } from '../state/AuthContext';
import { apiClient } from '../utils/apiClient';

type ComplaintStatus = 'pending' | 'in_progress' | 'resolved' | 'rejected';
type ComplaintPriority = 'low' | 'medium' | 'high' | 'urgent';

interface Complaint {
  id: string;
  title: string;
  category: string;
  description: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  admin_notes: string | null;
  created_at: string;
}

const StudentDashboard: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<ComplaintPriority>('medium');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchComplaints = async () => {
    if (!token) return;
    try {
      const data = await apiClient.get<Complaint[]>('/api/complaints/my', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(data);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  useEffect(() => {
    void fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      await apiClient.post<Complaint>(
        '/api/complaints',
        { title, category, description, priority },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      setTitle('');
      setCategory('');
      setDescription('');
      setPriority('medium');
      await fetchComplaints();
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <strong>HostelOps</strong> – Student Dashboard
        </div>
        <div>
          {user?.fullName} ({user?.role}){' '}
          <button onClick={logout} className="link-button">
            Logout
          </button>
        </div>
      </header>
      <main className="layout">
        <section className="card">
          <h2>Submit new complaint</h2>
          {error && <div className="error">{error}</div>}
          <form onSubmit={handleSubmit} className="form-grid">
            <label>
              Title
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </label>
            <label>
              Category
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Electrical, Plumbing, Cleanliness..."
                required
              />
            </label>
            <label>
              Priority
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as ComplaintPriority)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>
            <label className="full-width">
              Description
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                required
              />
            </label>
            <div className="full-width">
              <button type="submit" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit complaint'}
              </button>
            </div>
          </form>
        </section>

        <section className="card">
          <h2>My complaints</h2>
          {complaints.length === 0 && <p>No complaints yet.</p>}
          <ul className="list">
            {complaints.map((c) => (
              <li key={c.id} className="list-item">
                <div className="list-item-header">
                  <div>
                    <strong>{c.title}</strong> – {c.category}
                  </div>
                  <span className={`badge badge-${c.status}`}>{c.status}</span>
                </div>
                <div className="meta">
                  Priority: <span className={`badge badge-priority-${c.priority}`}>{c.priority}</span>{' '}
                  • Created: {new Date(c.created_at).toLocaleString()}
                </div>
                <p>{c.description}</p>
                {c.admin_notes && <p className="note">Admin notes: {c.admin_notes}</p>}
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;

