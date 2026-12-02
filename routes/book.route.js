import { Router } from 'express';
// תיקון: require הוחלף ב-import, ונמחקה השורה const express = require('express')
import {
    getAllBooks, getBookByCode, addBook, updateBook, deleteBook,
    borrowBook, returnBook, uploadImage
} from '../controllers/book.controller.js';
// חדש: middleware לבדיקת תקינות והעלאת קבצים
import { validate } from '../middlewares/validate.middleware.js';
import { uploadBookImage } from '../middlewares/upload.middleware.js';
import { addBookSchema, updateBookSchema, borrowSchema } from '../validations/book.validation.js';

const router = Router();

router.get('/', getAllBooks);
router.post('/', validate(addBookSchema), addBook);                 // חדש: הוספת ספר + בדיקת תקינות
router.post('/borrow', validate(borrowSchema), borrowBook);         // תיקון: נוספה בדיקת תקינות
router.post('/return', validate(borrowSchema), returnBook);         // תיקון: נוספה בדיקת תקינות
router.get('/:code', getBookByCode);                                // תיקון: חובר ניתוב שהיה חסר
router.put('/:code', validate(updateBookSchema), updateBook);       // חדש: עדכון ספר + בדיקת תקינות
router.delete('/:code', deleteBook);                                // חדש: מחיקת ספר
router.post('/:code/image', uploadBookImage, uploadImage);          // חדש: העלאת תמונה (סעיף 18)

// תיקון: נמחקה השורה module.exports - נשאר רק export default
export default router;