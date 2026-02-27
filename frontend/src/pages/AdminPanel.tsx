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

const AdminPanel: React.FC = () => {
  const { user, token, logout } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [statusFilter, setStatusFilter] = useState<ComplaintStatus | ''>('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchComplaints = async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (statusFilter) params.append('status', statusFilter);
      if (categoryFilter) params.append('category', categoryFilter);
      const qs = params.toString();
      const url = qs ? `/api/complaints?${qs}` : '/api/complaints';
      const data = await apiClient.get<Complaint[]>(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setComplaints(data);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void fetchComplaints();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const updateStatus = async (
    id: string,
    status: ComplaintStatus,
    adminNotes?: string,
  ) => {
    if (!token) return;
    try {
      await apiClient.patch(
        `/api/complaints/${id}/status`,
        { status, adminNotes },
        { headers: { Authorization: `Bearer ${token}` } },
      );
      await fetchComplaints();
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <strong>HostelOps</strong> – Admin Panel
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
          <h2>Filters</h2>
          <div className="filters">
            <label>
              Status
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as ComplaintStatus | '')}
              >
                <option value="">All</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
            </label>
            <label>
              Category
              <input
                type="text"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              />
            </label>
            <button onClick={() => void fetchComplaints()} disabled={loading}>
              {loading ? 'Loading...' : 'Apply'}
            </button>
          </div>
          {error && <div className="error">{error}</div>}
        </section>

        <section className="card">
          <h2>All complaints</h2>
          {complaints.length === 0 && <p>No complaints found.</p>}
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
                <div className="actions">
                  <button onClick={() => void updateStatus(c.id, 'pending')}>Pending</button>
                  <button onClick={() => void updateStatus(c.id, 'in_progress')}>
                    In progress
                  </button>
                  <button onClick={() => void updateStatus(c.id, 'resolved')}>Resolved</button>
                  <button onClick={() => void updateStatus(c.id, 'rejected')}>Rejected</button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default AdminPanel;

