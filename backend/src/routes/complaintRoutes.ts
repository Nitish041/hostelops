import { Router, Response } from 'express';
import { AuthRequest, authenticateJwt, authorizeRoles } from '../middleware/auth';
import {
  ComplaintPriority,
  ComplaintStatus,
  createComplaint,
  listComplaintsForAdmin,
  listComplaintsForUser,
  updateComplaintStatus,
} from '../models/complaintModel';

const router = Router();

// Student: create complaint
router.post(
  '/',
  authenticateJwt,
  authorizeRoles('student'),
  async (req: AuthRequest, res: Response) => {
    const { title, category, description, priority } = req.body as {
      title?: string;
      category?: string;
      description?: string;
      priority?: ComplaintPriority;
    };

    if (!title || !category || !description || !priority) {
      res
        .status(400)
        .json({ message: 'title, category, description, and priority are required' });
      return;
    }

    const complaint = await createComplaint({
      userId: req.user!.id,
      title,
      category,
      description,
      priority,
    });

    res.status(201).json(complaint);
  },
);

// Student: list own complaints
router.get(
  '/my',
  authenticateJwt,
  authorizeRoles('student'),
  async (req: AuthRequest, res: Response) => {
    const complaints = await listComplaintsForUser(req.user!.id);
    res.json(complaints);
  },
);

// Admin: list complaints with filters
router.get(
  '/',
  authenticateJwt,
  authorizeRoles('admin'),
  async (req: AuthRequest, res: Response) => {
    const { status, category } = req.query as {
      status?: ComplaintStatus;
      category?: string;
    };

    const complaints = await listComplaintsForAdmin({
      status,
      category,
    });
    res.json(complaints);
  },
);

// Admin: update complaint status
router.patch(
  '/:id/status',
  authenticateJwt,
  authorizeRoles('admin'),
  async (req: AuthRequest, res: Response) => {
    const { id } = req.params;
    const { status, adminNotes } = req.body as {
      status?: ComplaintStatus;
      adminNotes?: string;
    };

    if (!status) {
      res.status(400).json({ message: 'status is required' });
      return;
    }

    const updated = await updateComplaintStatus({
      complaintId: id,
      status,
      adminNotes,
    });

    if (!updated) {
      res.status(404).json({ message: 'Complaint not found' });
      return;
    }

    res.json(updated);
  },
);

export default router;

