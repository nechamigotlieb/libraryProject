import fs from 'fs';
// תיקון: במקום המערך - המודלים של mongoose
import { Book } from '../models/book.model.js';
import { User } from '../models/user.model.js';

const createError = (message, statusCode) => {
    const err = new Error(message);
    err.statusCode = statusCode;
    return err;
};

// חדש: מונע מתווים מיוחדים בחיפוש לשבש את הביטוי הרגולרי
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const getAllBooks = async (req, res) => {
    let { page = 1, limit = 10, name = "" } = req.query;
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;

    // תיקון: חיפוש לפי שם ישירות במסד הנתונים (חלק מהשם, בלי תלות באותיות גדולות/קטנות)
    const filter = name ? { name: { $regex: escapeRegex(name), $options: 'i' } } : {};

    // תיקון: דפדוף עם skip ו-limit במקום slice
    const books = await Book.find(filter)
        .skip((page - 1) * limit)
        .limit(limit);

    res.status(200).json(books);
};

export const getBookById = async (req, res, next) => {
    const book = await Book.findById(req.params.id);    // תיקון: חיפוש לפי _id במסד
    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }
    res.json(book);
};

export const addBook = async (req, res) => {
    const book = await Book.create(req.body);           // תיקון: שמירה במסד (שם כפול → שגיאה 409 מה-middleware)
    res.status(201).json({ message: "הספר נוסף בהצלחה", book });
};

export const updateBook = async (req, res, next) => {
    const book = await Book.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }               // new: מחזיר את הספר אחרי העדכון. runValidators: מפעיל את בדיקות הסכמה גם בעדכון
    );
    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }
    res.json({ message: "הספר עודכן בהצלחה", book });
};

export const deleteBook = async (req, res, next) => {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }
    res.json({ message: "הספר נמחק בהצלחה", book });
};

export const borrowBook = async (req, res, next) => {
    const { userId, bookId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    const book = await Book.findById(bookId);
    if (!book) {
        return next(createError('הספר לא נמצא', 404));
    }
    // equals - השוואה נכונה בין שני מזהי ObjectId
    if (user.borrowedBooks.some(b => b.code.equals(book._id))) {
        return next(createError('הספר כבר מושאל למשתמש זה', 409));
    }

    user.borrowedBooks.push({ code: book._id, name: book.name }); // תיקון: שומרים קוד + שם ספר
    await user.save();
    res.status(200).json({ message: "הספר הושאל בהצלחה", user });
};

export const returnBook = async (req, res, next) => {
    const { userId, bookId } = req.body;

    const user = await User.findById(userId);
    if (!user) {
        return next(createError('משתמש לא נמצא', 404));
    }
    if (!user.borrowedBooks.some(b => b.code.equals(bookId))) {
        return next(createError('הספר אינו מושאל למשתמש זה', 400));
    }

    user.borrowedBooks = user.borrowedBooks.filter(b => !b.code.equals(bookId));
    await user.save();
    res.status(200).json({ message: "הספר הוחזר בהצלחה", user });
};

export const uploadImage = async (req, res, next) => {
    const book = await Book.findById(req.params.id);
    if (!book) {
        if (req.file) fs.unlink(req.file.path, () => {});
        return next(createError('הספר לא נמצא', 404));
    }
    if (!req.file) {
        return next(createError('לא נשלח קובץ', 400));
    }
    book.image = req.file.filename;
    await book.save();                                   // תיקון: שמירה במסד
    res.json({ message: "התמונה הועלתה בהצלחה", book });
};