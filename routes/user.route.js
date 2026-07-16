const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');

const { validateRequest, userSignUpSchema, userSignInSchema } = require('../middlewares/validation.middleware');


router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);


router.post('/signup', validateRequest(userSignUpSchema), userController.signUp);
router.post('/signin', validateRequest(userSignInSchema), userController.signIn);


router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;