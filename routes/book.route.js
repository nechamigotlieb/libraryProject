import { Router } from 'express';
import {
    getAllBooks, getBookById, addBook, updateBook, deleteBook,
    borrowBook, returnBook, uploadImage
} from '../controllers/book.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { uploadBookImage } from '../middlewares/upload.middleware.js';
import { addBookSchema, updateBookSchema, borrowSchema } from '../validations/book.validation.js';

const router = Router();

router.get('/', getAllBooks);
router.post('/', validate(addBookSchema), addBook);
router.post('/borrow', validate(borrowSchema), borrowBook);
router.post('/return', validate(borrowSchema), returnBook);
router.get('/:id', getBookById);                           // תיקון: :id במקום :code
router.put('/:id', validate(updateBookSchema), updateBook);
router.delete('/:id', deleteBook);
router.post('/:id/image', uploadBookImage, uploadImage);

export default router;