import { Router } from 'express';
import { authenticate } from '../../middleware/authenticate.js';
import { requireRole } from '../../middleware/requireRole.js';
import { validate } from '../../middleware/validate.js';
import { get, save } from './founders.controller.js';
import { saveProfileSchema } from './founders.schema.js';

const router = Router();

router.use(authenticate, requireRole('FOUNDER'));

router.get('/me', get);
router.put('/me', validate(saveProfileSchema), save);

export default router;