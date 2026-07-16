const express = require('express');
const router = express.Router();


const bookController = require('../controllers/book.controller');

const { validateRequest, bookSchema } = require('../middlewares/validation.middleware');


router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById);


router.post('/', validateRequest(bookSchema), bookController.addBook);
router.put('/:id', validateRequest(bookSchema), bookController.updateBook);


router.delete('/:id', bookController.deleteBook);
router.post('/:id/borrow', bookController.borrowBook);
router.post('/:id/return', bookController.returnBook);

module.exports = router;