import { Router, Response } from 'express';
import { AuthRequest, authenticateJwt } from '../middleware/auth';
import { findUserById } from '../models/userModel';

const router = Router();

// Get current authenticated user profile
router.get('/me', authenticateJwt, async (req: AuthRequest, res: Response) => {
  const user = await findUserById(req.user!.id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  res.json({
    id: user.id,
    fullName: user.full_name,
    email: user.email,
    role: user.role,
    isActive: user.is_active,
    createdAt: user.created_at,
  });
});

export default router;

