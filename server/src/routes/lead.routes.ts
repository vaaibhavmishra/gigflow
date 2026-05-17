import { Router } from 'express';
import { leadController } from '../controllers/lead.controller';
import { authenticate } from '../middleware/auth';
import { authorize } from '../middleware/authorize';
import { validate } from '../middleware/validate';
import { createLeadSchema, updateLeadSchema } from '../types/schemas';
import { UserRole } from '../types/enums';

const router = Router();

// All lead routes require authentication
router.use(authenticate);

// GET /api/leads/export/csv — must be before /:id to avoid conflict
router.get(
  '/export/csv',
  authorize(UserRole.ADMIN, UserRole.SALES),
  leadController.exportCSV
);

// GET /api/leads
router.get('/', authorize(UserRole.ADMIN, UserRole.SALES), leadController.getLeads);

// GET /api/leads/:id
router.get('/:id', authorize(UserRole.ADMIN, UserRole.SALES), leadController.getLeadById);

// POST /api/leads
router.post(
  '/',
  authorize(UserRole.ADMIN, UserRole.SALES),
  validate(createLeadSchema),
  leadController.createLead
);

// PUT /api/leads/:id
router.put(
  '/:id',
  authorize(UserRole.ADMIN, UserRole.SALES),
  validate(updateLeadSchema),
  leadController.updateLead
);

// DELETE /api/leads/:id — admin only
router.delete('/:id', authorize(UserRole.ADMIN), leadController.deleteLead);

export default router;
