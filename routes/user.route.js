import { Router } from 'express';
import { signUp, signIn, getAllUsers, updateUser, deleteUser } from '../controllers/user.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { signUpSchema, signInSchema, updateUserSchema } from '../validations/user.validation.js';

const router = Router();

router.post('/sign-up', validate(signUpSchema), signUp);
router.post('/sign-in', validate(signInSchema), signIn);
router.get('/', getAllUsers);
router.put('/:id', validate(updateUserSchema), updateUser);
router.delete('/:id', deleteUser);

export default router;