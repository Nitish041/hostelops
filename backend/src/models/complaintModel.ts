import { pool } from '../config/db';
import { UserRole } from '../middleware/auth';

export type ComplaintStatus = 'pending' | 'in_progress' | 'resolved' | 'rejected';
export type ComplaintPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Complaint {
  id: string;
  user_id: string;
  title: string;
  category: string;
  description: string;
  priority: ComplaintPriority;
  status: ComplaintStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export async function createComplaint(params: {
  userId: string;
  title: string;
  category: string;
  description: string;
  priority: ComplaintPriority;
}): Promise<Complaint> {
  const result = await pool.query<Complaint>(
    `INSERT INTO complaints (user_id, title, category, description, priority)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [params.userId, params.title, params.category, params.description, params.priority],
  );
  return result.rows[0];
}

export async function listComplaintsForUser(userId: string): Promise<Complaint[]> {
  const result = await pool.query<Complaint>(
    `SELECT * FROM complaints
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId],
  );
  return result.rows;
}

export async function listComplaintsForAdmin(filters: {
  status?: ComplaintStatus;
  category?: string;
}): Promise<Complaint[]> {
  const conditions: string[] = [];
  const values: unknown[] = [];

  if (filters.status) {
    conditions.push(`status = $${conditions.length + 1}`);
    values.push(filters.status);
  }

  if (filters.category) {
    conditions.push(`category = $${conditions.length + 1}`);
    values.push(filters.category);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';

  const result = await pool.query<Complaint>(
    `SELECT * FROM complaints
     ${whereClause}
     ORDER BY created_at DESC`,
    values,
  );
  return result.rows;
}

export async function updateComplaintStatus(params: {
  complaintId: string;
  status: ComplaintStatus;
  adminNotes?: string;
}): Promise<Complaint | null> {
  const result = await pool.query<Complaint>(
    `UPDATE complaints
     SET status = $1,
         admin_notes = COALESCE($2, admin_notes),
         updated_at = NOW()
     WHERE id = $3
     RETURNING *`,
    [params.status, params.adminNotes || null, params.complaintId],
  );
  return result.rows[0] || null;
}

