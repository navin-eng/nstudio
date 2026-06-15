import { Router } from 'express';
import { createLead, getLeads } from '../controllers/lead';
import { verifyToken, requireRole } from '../middleware/auth';

const router = Router();

// Public submission
router.post('/', createLead);

// Protected retrieval (Admin & Super Admin only)
router.get('/', verifyToken, requireRole(['ADMIN', 'SUPER_ADMIN']), getLeads);

export default router;
