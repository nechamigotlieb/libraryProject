import { Router } from 'express';
import bookRoutes from './book.route.js';
import userRoutes from './user.route.js';

const router = Router();

router.use('/books', bookRoutes);
router.use('/users', userRoutes);



export default router;