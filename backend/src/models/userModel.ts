import { pool } from '../config/db';
import { UserRole } from '../middleware/auth';

export interface User {
  id: string;
  full_name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const result = await pool.query<User>('SELECT * FROM users WHERE email = $1', [email]);
  return result.rows[0] || null;
}

export async function findUserById(id: string): Promise<User | null> {
  const result = await pool.query<User>('SELECT * FROM users WHERE id = $1', [id]);
  return result.rows[0] || null;
}

export async function createUser(params: {
  fullName: string;
  email: string;
  passwordHash: string;
  role?: UserRole;
}): Promise<User> {
  const result = await pool.query<User>(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [params.fullName, params.email, params.passwordHash, params.role || 'student'],
  );
  return result.rows[0];
}

