
import { Router } from 'express';

const express = require('express');

const { getAllBooks, borrowBook, returnBook } = require('../controllers/book.controller');
const router = Router();

router.get('/', getAllBooks);
router.post('/borrow', borrowBook);
router.post('/return', returnBook);

module.exports = router;
export default router;