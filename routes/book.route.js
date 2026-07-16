import express from 'express';
import * as bookController from '../controllers/book.controller.js';
import { validateRequest, bookSchema } from '../middlewares/validation.middleware.js';

const router = express.Router();

router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);

router.post('/', validateRequest(bookSchema), bookController.addBook);
router.put('/:id', validateRequest(bookSchema), bookController.updateBook);

router.delete('/:id', bookController.deleteBook);
router.post('/:id/borrow', bookController.borrowBook);
router.post('/:id/return', bookController.returnBook);

export default router;