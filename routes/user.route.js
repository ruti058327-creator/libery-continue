import express from 'express';
import * as userController from '../controllers/user.controller.js';
import { validateRequest, userSignUpSchema, userSignInSchema } from '../middlewares/validation.middleware.js';

const router = express.Router();

router.get('/', userController.getAllUsers);

router.post('/signup', validateRequest(userSignUpSchema), userController.signUp);
router.post('/signin', validateRequest(userSignInSchema), userController.signIn);

router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router; 