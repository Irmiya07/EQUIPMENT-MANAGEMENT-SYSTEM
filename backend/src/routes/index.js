import { Router } from 'express';
import {rateLimit} from 'express-rate-limit';
import * as auth from '../controllers/authController.js';
import * as eq from '../controllers/equipmentController.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20,
  message: { success: false, message: 'Too many attempts, try again later' } });

router.get('/health', (req, res) => res.json({ success: true, message: 'OK' }));
router.post('/auth/register', limiter, auth.register);
router.post('/auth/login', limiter, auth.login);
router.get('/auth/me', protect, auth.me);

router.use('/equipment', protect);
router.route('/equipment').get(eq.list).post(eq.create);
router.route('/equipment/:id').get(eq.getOne).put(eq.update).delete(eq.remove);
router.patch('/equipment/:id/status', eq.changeStatus);

export default router;